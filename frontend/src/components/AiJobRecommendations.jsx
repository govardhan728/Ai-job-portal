import React, { useState, useEffect } from "react";
import { aiService } from "../services/api.js";

export default function AiJobRecommendations({ userSkills }) {
  const [skills, setSkills] = useState(userSkills || "Java, Spring Boot, React, SQL");
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedJobForGap, setSelectedJobForGap] = useState(null);
  const [gapData, setGapData] = useState(null);

  const fetchRecommendations = async (targetSkills) => {
    setLoading(true);
    try {
      const data = await aiService.getJobRecommendations(targetSkills || skills);
      setRecommendations(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecommendations(userSkills);
  }, [userSkills]);

  const handleGapAnalysis = async (jobId) => {
    setSelectedJobForGap(jobId);
    setGapData(null);
    try {
      const res = await aiService.analyzeSkillGap(jobId, skills);
      setGapData(res);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">🎯 Personalized AI Job Recommendations</h2>
          <p className="text-xs text-slate-500">AI algorithm ranks posted jobs based on your technical skill alignment.</p>
        </div>
        <button
          onClick={() => fetchRecommendations(skills)}
          disabled={loading}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? "Matching..." : "🔄 Refresh Match"}
        </button>
      </div>

      <div className="mt-4">
        <label className="block text-xs font-semibold text-slate-600">Your Current Skills</label>
        <div className="mt-1 flex gap-2">
          <input
            type="text"
            className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:border-indigo-500 focus:outline-none"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="e.g. Java, React, Docker, Spring Boot"
          />
          <button
            onClick={() => fetchRecommendations(skills)}
            className="rounded-lg bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Update
          </button>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {recommendations.length === 0 && !loading && (
          <p className="text-sm text-slate-500 italic">No job recommendations found. Try updating your skills above.</p>
        )}

        {recommendations.map((item, idx) => (
          <div key={idx} className="rounded-xl border border-slate-200 p-4 transition hover:border-indigo-300 hover:shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-900 text-base">{item.job?.title}</h3>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-extrabold text-emerald-800">
                    {item.matchPercentage}% Match
                  </span>
                </div>
                <p className="text-xs font-medium text-slate-600">{item.job?.company} • {item.job?.location} • {item.job?.salary}</p>
              </div>
              <button
                onClick={() => handleGapAnalysis(item.job?.id)}
                className="rounded-lg border border-indigo-600 px-3 py-1.5 text-xs font-semibold text-indigo-600 hover:bg-indigo-50"
              >
                📊 Skill Gap Analysis
              </button>
            </div>

            <p className="mt-2 text-xs text-slate-600 line-clamp-2">{item.job?.description}</p>
            <p className="mt-2 text-xs font-semibold text-indigo-700">💡 Why suitable: {item.fitReason}</p>

            {/* Skill Gap Drawer */}
            {selectedJobForGap === item.job?.id && (
              <div className="mt-4 rounded-lg bg-slate-50 p-4 border border-slate-200 space-y-3">
                <h4 className="text-xs font-bold text-slate-900 uppercase">Skill Gap & Learning Roadmap for {item.job?.title}</h4>
                {gapData ? (
                  <>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="font-bold text-emerald-700">Matching Skills:</span>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {gapData.matchingSkills?.map((s, i) => (
                            <span key={i} className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-[10px] font-semibold">{s}</span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <span className="font-bold text-rose-700">Required Skill Gap:</span>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {gapData.missingSkills?.map((s, i) => (
                            <span key={i} className="bg-rose-100 text-rose-800 px-2 py-0.5 rounded text-[10px] font-semibold">{s}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-700">🎓 Recommended Learning:</span>
                      <ul className="mt-1 list-disc list-inside text-xs text-slate-600">
                        {gapData.recommendedCourses?.map((course, i) => (
                          <li key={i}>{course}</li>
                        ))}
                      </ul>
                    </div>
                    <p className="text-xs italic text-slate-600">{gapData.roadmapAdvice}</p>
                  </>
                ) : (
                  <p className="text-xs text-slate-500">Calculating skill gap metrics...</p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
