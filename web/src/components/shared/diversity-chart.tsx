"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const AGE_DATA = [
  { group: "12-18", count: 8 },
  { group: "19-25", count: 6 },
  { group: "26-35", count: 12 },
  { group: "36-45", count: 10 },
  { group: "46-55", count: 5 },
  { group: "56-68", count: 4 },
];

const NATIONALITY_DATA = [
  { country: "India", count: 18 },
  { country: "USA", count: 12 },
  { country: "Canada", count: 4 },
  { country: "UK", count: 3 },
  { country: "Japan", count: 2 },
  { country: "Germany", count: 2 },
  { country: "Australia", count: 2 },
  { country: "Singapore", count: 2 },
];

const SAFFRON = "#D4600A";
const TEAL = "#1A4A4A";
const GOLD = "#C9A84C";
const MAROON = "#5C1A1A";

const AGE_COLORS = [SAFFRON, GOLD, TEAL, MAROON, "#E8853A", "#2A6A6A"];
const NATION_COLORS = [SAFFRON, TEAL, GOLD, MAROON, "#E8853A", "#2A6A6A", "#D4BD72", "#7A2E2E"];

export function DiversityChart() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
      {/* Age Distribution */}
      <div>
        <h4 className="font-[family-name:var(--font-display)] text-xl font-semibold text-maroon mb-4 text-center">
          Age Distribution
        </h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={AGE_DATA} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
              <XAxis
                dataKey="group"
                tick={{ fill: MAROON, fontSize: 13 }}
                axisLine={{ stroke: GOLD }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: MAROON, fontSize: 13 }}
                axisLine={{ stroke: GOLD }}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FDF6E3",
                  border: `1px solid ${GOLD}`,
                  borderRadius: "8px",
                  color: MAROON,
                }}
              />
              <Bar dataKey="count" radius={[6, 6, 0, 0]} name="Students">
                {AGE_DATA.map((_, index) => (
                  <Cell key={`age-${index}`} fill={AGE_COLORS[index % AGE_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Nationality Mix */}
      <div>
        <h4 className="font-[family-name:var(--font-display)] text-xl font-semibold text-maroon mb-4 text-center">
          Nationality Mix
        </h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={NATIONALITY_DATA}
              layout="vertical"
              margin={{ top: 5, right: 10, left: 20, bottom: 5 }}
            >
              <XAxis
                type="number"
                tick={{ fill: MAROON, fontSize: 13 }}
                axisLine={{ stroke: GOLD }}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="country"
                tick={{ fill: MAROON, fontSize: 13 }}
                axisLine={{ stroke: GOLD }}
                tickLine={false}
                width={70}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FDF6E3",
                  border: `1px solid ${GOLD}`,
                  borderRadius: "8px",
                  color: MAROON,
                }}
              />
              <Bar dataKey="count" radius={[0, 6, 6, 0]} name="Students">
                {NATIONALITY_DATA.map((_, index) => (
                  <Cell key={`nat-${index}`} fill={NATION_COLORS[index % NATION_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
