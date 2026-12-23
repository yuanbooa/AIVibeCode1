import { useMemo, useState } from "react";
import { Calculator, Copy, Download, Play, RotateCcw, TriangleAlert } from "./icons";

// 订单解析模拟器：前端确定性规则模拟，非真实 AI 调用。
// 演示案例设计原则：AI 只抽取结构，算账用确定性代码，金额以「分」整数计算。

export interface ParsedRow {
  raw: string;
  name: string;
  product: string;
  qty: number;
  priceCents: number;
  paid: boolean;
  ok: boolean;
  error?: string;
}

const SAMPLE = `【周六团购接龙】土鸡蛋 / 草莓
1. 王小明 土鸡蛋 x2 29.9元 已付 138****1024
2. 李华 草莓 2份 ¥39.9 未付
3. 张阿姨 土鸡蛋×1 29.9 已付款
4. 刘洋 草莓 x3 39.90 未付款
5. 陈静 土鸡蛋 2 29.9元 已付
6. 赵磊 帮忙带一份那个
7. 孙悦 草莓 x1 39.9 已付`;

function parseLine(raw: string): ParsedRow {
  const line = raw.replace(/^\s*\d+[.、)]\s*/, "").trim();
  const base: ParsedRow = { raw, name: "", product: "", qty: 0, priceCents: 0, paid: false, ok: false };
  if (!line || line.startsWith("【") || line.startsWith("#")) {
    return { ...base, error: "标题/空行，已跳过" };
  }
  const paid = /已付|已付款|付了/.test(line);
  const unpaid = /未付|未付款|没付/.test(line);
  const priceMatch = line.match(/[¥￥]\s*(\d+(?:\.\d{1,2})?)|(\d+(?:\.\d{1,2})?)\s*元/) ??
    line.match(/\s(\d+\.\d{1,2})(?:\s|$)/);
  const qtyMatch = line.match(/[x×*]\s*(\d+)|(\d+)\s*(?:份|盒|斤|个|箱)/) ??
    line.match(/\s(\d+)\s+(?=\d)/);
  const tokens = line
    .replace(/1[3-9]\d\*{4}\d{4}|1[3-9]\d{9}/g, " ")
    .replace(/[x×*]\s*\d+|\d+\s*(?:份|盒|斤|个|箱)/g, " ")
    .replace(/[¥￥]\s*\d+(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?\s*元/g, " ")
    .replace(/\s\d+(?:\.\d{1,2})?(?=\s|$)/g, " ")
    .replace(/已付款|未付款|已付|未付|付了|没付/g, " ")
    .split(/\s+/)
    .filter((t) => t && !/^[x×*]+$/i.test(t));
  const [name = "", ...rest] = tokens;
  const product = rest.join(" ");
  const priceStr = priceMatch?.[1] ?? priceMatch?.[2];
  const qtyStr = qtyMatch?.[1] ?? qtyMatch?.[2];
  if (!name || !product || !priceStr || !qtyStr || (!paid && !unpaid)) {
    const missing = [
      !name && "姓名", !product && "商品", !qtyStr && "数量",
      !priceStr && "单价", !paid && !unpaid && "付款状态",
    ].filter(Boolean).join("、");
    return { ...base, name, product, paid, error: `缺少${missing}，请修正后重新解析` };
  }
  return {
    raw, name, product,
    qty: parseInt(qtyStr, 10),
    priceCents: Math.round(parseFloat(priceStr) * 100),
    paid, ok: true,
  };
}

const yuan = (cents: number) => `¥${(cents / 100).toFixed(2)}`;
const hashText = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return `parse-${(h >>> 0).toString(16)}`;
};

export function OrderSimulator() {
  const [text, setText] = useState(SAMPLE);
  const [rows, setRows] = useState<ParsedRow[] | null>(null);
  const [lastHash, setLastHash] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const [fixDraft, setFixDraft] = useState<Record<number, string>>({});

  const okRows = useMemo(() => (rows ?? []).filter((r) => r.ok), [rows]);
  const failRows = useMemo(
    () => (rows ?? []).map((r, i) => ({ r, i })).filter(({ r }) => !r.ok && !r.error?.includes("跳过")),
    [rows],
  );
  const totalCents = okRows.reduce((s, r) => s + r.qty * r.priceCents, 0);
  const unpaidRows = okRows.filter((r) => !r.paid);
  const unpaidCents = unpaidRows.reduce((s, r) => s + r.qty * r.priceCents, 0);

  const runParse = () => {
    const h = hashText(text.trim());
    if (h === lastHash && rows) {
      setNotice(`幂等提示：相同内容已处理（幂等键 ${h}），未重复解析、未重复扣额度。修改文本后再解析。`);
      return;
    }
    setLastHash(h);
    setRows(text.split("\n").map(parseLine));
    setFixDraft({});
    setNotice(`解析完成（幂等键 ${h}）。草稿状态：确认无误后才成为正式订单。`);
  };

  const applyFix = (index: number) => {
    const draft = fixDraft[index];
    if (!draft || !rows) return;
    const next = [...rows];
    next[index] = parseLine(draft);
    setRows(next);
    setNotice(next[index]?.ok ? "该行已修正并通过校验。" : "该行仍未通过校验，请补齐姓名/商品/数量/单价/付款状态。");
  };

  const editCell = (index: number, patch: Partial<ParsedRow>) => {
    if (!rows) return;
    const next = [...rows];
    const cur = next[index];
    if (!cur) return;
    next[index] = { ...cur, ...patch };
    setRows(next);
  };

  const copyUnpaid = async () => {
    const content = unpaidRows
      .map((r) => `${r.name} ${r.product} x${r.qty} 应付 ${yuan(r.qty * r.priceCents)}`)
      .join("\n");
    try {
      await navigator.clipboard.writeText(`未付款名单（共 ${unpaidRows.length} 人，合计 ${yuan(unpaidCents)}）\n${content}`);
      setNotice("未付款名单已复制，可粘贴回微信群催付（系统不自动发送）。");
    } catch {
      setNotice("复制失败，请手动选中名单复制。");
    }
  };

  const exportCsv = () => {
    const csv = ["姓名,商品,数量,单价(元),金额(元),金额(分),付款状态",
      ...okRows.map((r) => [r.name, r.product, r.qty, (r.priceCents / 100).toFixed(2),
        ((r.qty * r.priceCents) / 100).toFixed(2), r.qty * r.priceCents, r.paid ? "已付" : "未付"].join(",")),
    ].join("\n");
    const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "团长订单-演练导出.csv";
    a.click();
    URL.revokeObjectURL(url);
    setNotice("CSV 已导出（演练数据）。");
  };

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <Calculator className="h-5 w-5 text-[#db2777]" aria-hidden />
        <h3 className="text-lg font-bold text-[var(--text)]">订单解析模拟器</h3>
        <span className="rounded-full bg-[#db2777]/10 px-2.5 py-1 text-xs font-semibold text-[#db2777]">
          前端规则模拟 · 非真实 AI 调用
        </span>
        <span className="rounded-full bg-[var(--surface-2)] px-2.5 py-1 text-xs text-[var(--dim)]">
          演练数据 · 手机号已脱敏
        </span>
      </div>
      <p className="mt-2 text-sm leading-6 text-[var(--dim)]">
        粘贴微信群接龙文本，规则引擎抽取姓名/商品/数量/单价/付款状态，金额以「分」整数计算。
        真实产品设计中此步由 LLM 结构化抽取 + 规则校验完成，算账始终是确定性代码。
      </p>

      <label htmlFor="sim-input" className="mt-4 block text-sm font-semibold text-[var(--text)]">
        接龙文本（每行一条：姓名 商品 x数量 单价 已付/未付）
      </label>
      <textarea
        id="sim-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={8}
        className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3 text-sm leading-6 text-[var(--text)] outline-none focus:border-[var(--accent)]"
      />
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={runParse}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white">
          <Play className="h-4 w-4" aria-hidden /> 解析为订单草稿
        </button>
        <button type="button" onClick={() => { setText(SAMPLE); setRows(null); setLastHash(null); setNotice(""); }}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text)]">
          <RotateCcw className="h-4 w-4" aria-hidden /> 恢复示例
        </button>
        {rows && okRows.length > 0 && (
          <>
            <button type="button" onClick={copyUnpaid}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text)]">
              <Copy className="h-4 w-4" aria-hidden /> 复制未付款名单
            </button>
            <button type="button" onClick={exportCsv}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text)]">
              <Download className="h-4 w-4" aria-hidden /> 导出 CSV
            </button>
          </>
        )}
      </div>
      {notice && <p role="status" className="mt-3 rounded-xl bg-[var(--surface-2)] px-3 py-2 text-sm text-[var(--dim)]">{notice}</p>}

      {rows && (
        <div className="mt-4">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-[var(--surface-2)] p-3">
              <p className="text-xs text-[var(--dim)]">有效订单</p>
              <p className="text-xl font-bold text-[var(--text)]">{okRows.length} 单</p>
            </div>
            <div className="rounded-xl bg-[var(--surface-2)] p-3">
              <p className="text-xs text-[var(--dim)]">总金额（分：{totalCents}）</p>
              <p className="text-xl font-bold text-[var(--text)]">{yuan(totalCents)}</p>
            </div>
            <div className="rounded-xl bg-[#dc2626]/10 p-3">
              <p className="text-xs text-[#dc2626]">未付款 {unpaidRows.length} 人</p>
              <p className="text-xl font-bold text-[#dc2626]">{yuan(unpaidCents)}</p>
            </div>
          </div>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] text-xs text-[var(--dim)]">
                  <th className="py-2 pr-2">姓名</th><th className="py-2 pr-2">商品</th>
                  <th className="py-2 pr-2">数量</th><th className="py-2 pr-2">单价</th>
                  <th className="py-2 pr-2">金额（分）</th><th className="py-2">状态</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => r.ok ? (
                  <tr key={i} className="border-b border-[var(--border)]/60 text-[var(--text)]">
                    <td className="py-2 pr-2 font-medium">{r.name}</td>
                    <td className="py-2 pr-2">{r.product}</td>
                    <td className="py-2 pr-2">
                      <input aria-label={`${r.name} 数量`} type="number" min={1} max={999} value={r.qty}
                        onChange={(e) => editCell(i, { qty: Math.max(1, Number(e.target.value) || 1) })}
                        className="w-16 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-2 py-1" />
                    </td>
                    <td className="py-2 pr-2">{yuan(r.priceCents)}</td>
                    <td className="py-2 pr-2 font-mono2">{r.qty * r.priceCents} 分 · {yuan(r.qty * r.priceCents)}</td>
                    <td className="py-2">
                      <button type="button" aria-label={`切换 ${r.name} 付款状态`}
                        onClick={() => editCell(i, { paid: !r.paid })}
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${r.paid ? "bg-[#16a34a]/10 text-[#16a34a]" : "bg-[#dc2626]/10 text-[#dc2626]"}`}>
                        {r.paid ? "已付" : "未付"}
                      </button>
                    </td>
                  </tr>
                ) : null)}
              </tbody>
            </table>
          </div>

          {failRows.length > 0 && (
            <div className="mt-4 rounded-xl border border-[#dc2626]/40 bg-[#dc2626]/5 p-3">
              <p className="flex items-center gap-1.5 text-sm font-bold text-[#dc2626]">
                <TriangleAlert className="h-4 w-4" aria-hidden /> 解析失败 {failRows.length} 行（标红保留原文，可手动修正）
              </p>
              {failRows.map(({ r, i }) => (
                <div key={i} className="mt-2 flex flex-col gap-2 sm:flex-row">
                  <input aria-label={`修正第 ${i + 1} 行`} value={fixDraft[i] ?? r.raw}
                    onChange={(e) => setFixDraft((d) => ({ ...d, [i]: e.target.value }))}
                    className="min-h-11 flex-1 rounded-lg border border-[#dc2626]/40 bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]" />
                  <button type="button" onClick={() => applyFix(i)}
                    className="rounded-full bg-[#dc2626] px-4 py-2 text-sm font-semibold text-white">
                    重新解析此行
                  </button>
                  <span className="self-center text-xs text-[#dc2626]">{r.error}</span>
                </div>
              ))}
            </div>
          )}
          <p className="mt-3 text-xs leading-5 text-[var(--dim)]">
            草稿确认原则：解析结果先落草稿，用户确认后才成为正式订单；改数量后金额由确定性代码重算。
          </p>
        </div>
      )}
    </div>
  );
}
