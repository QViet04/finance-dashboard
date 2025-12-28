import Link from "next/link";
import { RISK_PROFILES } from "@/lib/constants";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Activity, ArrowRight } from "lucide-react";

export default function HomePage() {
  const profiles = Object.values(RISK_PROFILES);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-16 px-4 relative overflow-hidden">

      {/* Hiệu ứng nền */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-200/30 rounded-full blur-3xl -z-10 opacity-50 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto space-y-12 relative z-10">

        {/* Header */}
        <div className="text-center space-y-6 animate-in fade-in slide-in-from-top-4 duration-700">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-700 via-indigo-600 to-teal-500">
              Financial Freedom
            </span>
            <br className="sm:hidden" /> Simulator
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Khám phá sức mạnh của lãi suất kép. Chọn một chiến lược đầu tư bên dưới để bắt đầu hành trình.
          </p>
        </div>

        {/* Danh sách thẻ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {profiles.map((profile, index) => (
            <Link
              key={profile.id}
              href={`/${profile.id}`}
              className="block animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-both"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <Card className="h-full group cursor-pointer transition-all duration-300 bg-white/80 backdrop-blur-md border-slate-200/60 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-900/10 hover:border-blue-300/50 relative overflow-hidden">
                <CardHeader className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 rounded-2xl ${profile.color} flex items-center justify-center text-white text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform`}>
                      {profile.name.charAt(0)}
                    </div>

                    <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm
                      ${profile.riskLevel === 'Low' ? 'bg-emerald-100 text-emerald-700' :
                        profile.riskLevel === 'Medium' ? 'bg-blue-100 text-blue-700' :
                          'bg-rose-100 text-rose-700'}`}>
                      {profile.riskLevel} Risk
                    </span>
                  </div>

                  <CardTitle className="text-2xl font-bold text-slate-800 group-hover:text-blue-700 transition-colors">
                    {profile.name}
                  </CardTitle>
                  <CardDescription className="text-slate-500 text-base mt-2 line-clamp-2">
                    {profile.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="relative z-10">
                  <div className="space-y-4 pt-4 border-t border-slate-100/50">
                    <div className="flex justify-between items-center p-3 rounded-lg bg-slate-50/80 group-hover:bg-blue-50/50 transition-colors">
                      <div className="flex items-center text-slate-600 text-sm font-medium">
                        <TrendingUp className="w-4 h-4 mr-2 text-green-500" />
                        Lợi nhuận kỳ vọng
                      </div>
                      <span className="text-lg font-extrabold text-slate-900">
                        {(profile.expectedReturn * 100).toFixed(1)}% <span className="text-xs font-normal text-slate-500">/năm</span>
                      </span>
                    </div>

                    <div className="flex justify-between items-center p-3 rounded-lg bg-slate-50/80 group-hover:bg-blue-50/50 transition-colors">
                      <div className="flex items-center text-slate-600 text-sm font-medium">
                        <Activity className="w-4 h-4 mr-2 text-orange-500" />
                        Độ biến động
                      </div>
                      <span className="text-lg font-extrabold text-slate-700">
                        {(profile.volatility * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center text-blue-600 font-semibold group-hover:text-blue-700">
                    Bắt đầu mô phỏng
                    <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>

                {/* Decoration blob nhẹ phía sau (đã chỉnh lại để không che chữ) */}
                <div className={`absolute top-0 right-0 w-32 h-32 ${profile.color} opacity-[0.03] rounded-bl-full pointer-events-none transition-opacity group-hover:opacity-10`} />
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}