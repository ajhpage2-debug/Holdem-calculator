import React, { useState, useEffect } from 'react';
import { Clock, TrendingUp, TrendingDown, Calculator, Share2, RotateCcw } from 'lucide-react';

function parseTime(value: string, isStart = false): number {
  const num = parseInt(value || '0', 10);
  const hour = Math.floor(num / 100);
  const min = num % 100;
  let h = hour;
  if (isStart) {
    h += 12;
  } else {
    if (hour < 12) h += 24;
  }
  return h + min / 60;
}

function formatHours(hours: number): string {
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  if (m === 0) return `${h}시간`;
  return `${h}시간 ${m}분`;
}

export default function App() {
  const [start, setStart] = useState('830');
  const [end, setEnd] = useState('430');
  const [amount, setAmount] = useState('');
  const [animated, setAnimated] = useState(false);
  const [shared, setShared] = useState(false);

  const startTime = parseTime(start, true);
  const endTime = parseTime(end, false);
  const hours = Math.max(0, endTime - startTime);
  const fee = Math.ceil(2.5 * hours + 1 + (hours >= 7 ? 1 : 0));
  const playAmount = parseFloat(amount || '0');
  const isWin = playAmount >= 0;

  const result =
    isWin
      ? playAmount + fee
      : Math.floor(0.85 * Math.abs(playAmount)) - fee;

  const isProfit = result >= 0;

  useEffect(() => {
    setAnimated(false);
    const t = setTimeout(() => setAnimated(true), 50);
    return () => clearTimeout(t);
  }, [start, end, amount]);

  const handleShare = async () => {
    const text = `홀덤 결과: ${hours > 0 ? formatHours(hours) : '?'} 플레이\n딴/잃은 금액: ${playAmount >= 0 ? '+' : ''}${playAmount}만원\n수수료: ${fee}만원\n최종: ${isProfit ? '+' : ''}${result}만원`;
    try {
      await navigator.clipboard.writeText(text);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    } catch {
      /* clipboard not available */
    }
  };

  const handleReset = () => {
    setStart('830');
    setEnd('430');
    setAmount('');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 mb-4 shadow-lg shadow-emerald-500/20">
            <Calculator size={26} className="text-black" />
          </div>
          <h1 className="text-3xl font-black tracking-tight text-white">홀덤 계산기</h1>
          <p className="text-zinc-500 mt-1 text-sm">실제 수익을 정확하게 계산하세요</p>
        </div>

        {/* Card */}
        <div className="bg-[#141414] rounded-3xl border border-white/5 shadow-2xl overflow-hidden">
          {/* Time Section */}
          <div className="p-6 space-y-4">
            <div className="flex items-center gap-2 mb-1">
              <Clock size={14} className="text-zinc-500" />
              <span className="text-xs uppercase tracking-widest text-zinc-500 font-semibold">플레이 시간</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-zinc-500 mb-2 font-medium">시작 (오후)</label>
                <input
                  type="number"
                  value={start}
                  onChange={(e) => setStart(e.target.value)}
                  className="w-full rounded-xl bg-[#1e1e1e] border border-white/5 px-3 py-3 text-xl font-bold outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all text-center"
                  placeholder="830"
                />
                <p className="text-[10px] text-zinc-600 text-center mt-1">오후 8:30 → 830</p>
              </div>
              <div>
                <label className="block text-xs text-zinc-500 mb-2 font-medium">종료 (다음날)</label>
                <input
                  type="number"
                  value={end}
                  onChange={(e) => setEnd(e.target.value)}
                  className="w-full rounded-xl bg-[#1e1e1e] border border-white/5 px-3 py-3 text-xl font-bold outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all text-center"
                  placeholder="430"
                />
                <p className="text-[10px] text-zinc-600 text-center mt-1">새벽 4:30 → 430</p>
              </div>
            </div>

            {hours > 0 && (
              <div className="flex items-center justify-between bg-[#1a1a1a] rounded-xl py-2.5 px-4 border border-white/5">
                <div className="flex items-center gap-2">
                  <Clock size={13} className="text-emerald-400" />
                  <span className="text-sm text-zinc-300 font-medium">{formatHours(hours)} 플레이</span>
                </div>
                <span className="text-zinc-500 text-xs">수수료 {fee}만원</span>
              </div>
            )}
          </div>

          <div className="h-px bg-white/5 mx-6" />

          {/* Amount Section */}
          <div className="p-6 space-y-3">
            <div className="flex items-center gap-2 mb-1">
              {isWin && amount !== '' ? (
                <TrendingUp size={14} className="text-emerald-400" />
              ) : (
                <TrendingDown size={14} className="text-rose-400" />
              )}
              <span className="text-xs uppercase tracking-widest text-zinc-500 font-semibold">딴 / 잃은 금액</span>
            </div>

            <div className="relative">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full rounded-xl bg-[#1e1e1e] border border-white/5 px-4 py-4 text-3xl font-black outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all text-center pr-14"
                placeholder="0"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 font-bold text-sm">만원</span>
            </div>
            <div className="flex gap-3 text-xs text-zinc-600 justify-center">
              <span className="text-emerald-500/70">+50 = 50만원 이김</span>
              <span className="text-zinc-700">·</span>
              <span className="text-rose-500/70">-50 = 50만원 잃음</span>
            </div>
          </div>

          {/* Result */}
          <div
            className={`mx-4 mb-4 rounded-2xl p-6 text-center transition-all duration-500 ${
              animated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            } ${
              isProfit
                ? 'bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/20'
                : 'bg-gradient-to-br from-rose-500 to-red-700 shadow-lg shadow-rose-500/20'
            }`}
          >
            <div className="text-sm font-semibold text-white/70 mb-1">최종 결과</div>
            <div className="text-6xl font-black text-white tracking-tight">
              {isProfit ? '+' : ''}{result}
            </div>
            <div className="text-white/70 font-semibold mt-1">만원</div>

            {hours > 0 && (
              <div className="mt-4 pt-3 border-t border-white/20 space-y-1">
                <div className="flex justify-between text-xs text-white/60">
                  <span>플레이 금액</span>
                  <span className="font-semibold text-white/80">{playAmount >= 0 ? '+' : ''}{playAmount}만원</span>
                </div>
                <div className="flex justify-between text-xs text-white/60">
                  <span>총 수수료</span>
                  <span className="font-semibold text-white/80">-{fee}만원</span>
                </div>
                {playAmount < 0 && (
                  <div className="flex justify-between text-xs text-white/60">
                    <span>15% 처세 적용</span>
                    <span className="font-semibold text-white/80">{Math.floor(0.85 * Math.abs(playAmount))}만원</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2 px-4 pb-5">
            <button
              onClick={handleReset}
              className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-[#1e1e1e] hover:bg-[#252525] border border-white/5 py-3 text-sm font-medium text-zinc-400 hover:text-white transition-all active:scale-95"
            >
              <RotateCcw size={14} />
              초기화
            </button>
            <button
              onClick={handleShare}
              className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-[#1e1e1e] hover:bg-[#252525] border border-white/5 py-3 text-sm font-medium text-zinc-400 hover:text-white transition-all active:scale-95"
            >
              <Share2 size={14} />
              {shared ? '복사됨!' : '결과 공유'}
            </button>
          </div>
        </div>

        {/* Formula breakdown */}
        <div className="mt-4 rounded-2xl bg-[#141414] border border-white/5 p-4">
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px]">
              <span className="text-zinc-600">시급</span>
              <span className="text-zinc-400">2.5만원 / 시간</span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span className="text-zinc-600">택시비</span>
              <span className="text-zinc-400">1만원</span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span className="text-zinc-600">7시간 이상 추가</span>
              <span className="text-zinc-400">+1만원</span>
            </div>
            <div className="h-px bg-white/5 my-1" />
            <div className="flex justify-between text-[11px]">
              <span className="text-zinc-600">손실 시 처세</span>
              <span className="text-zinc-400">15% 차감</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
