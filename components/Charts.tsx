import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function Charts({ analysis }: any) {
  return (
    <section className="charts">
      <div className="card chart">
        <p className="eyebrow">Timeline</p>
        <h2>Winrate dans le temps</h2>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={analysis?.charts?.timeline ?? []}>
            <CartesianGrid strokeDasharray="3 3" stroke="#263247" />
            <XAxis dataKey="date" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" domain={[0, 100]} />
            <Tooltip />
            <Area dataKey="winrate" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.22} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="card chart">
        <p className="eyebrow">Files</p>
        <h2>Performance par file</h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={analysis?.charts?.queues ?? []}>
            <CartesianGrid strokeDasharray="3 3" stroke="#263247" />
            <XAxis dataKey="queue" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" domain={[0, 100]} />
            <Tooltip />
            <Bar dataKey="winrate" fill="#22d3ee" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
