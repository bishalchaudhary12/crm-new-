/** @format */

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { BarChart3, Users, Calendar } from "lucide-react";

export default function DashboardPreview() {
  return (
    <section className="py-24 px-6 bg-linear-to-r from-purple-600 via-blue-500 to-indigo-600">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-4xl font-bold text-center mb-12">
          See Your Dashboard in Action
        </h3>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative bg-zinc-900/70 border border-zinc-800 rounded-2xl p-8 backdrop-blur-xl shadow-2xl overflow-hidden"
        >
          {/* Top Panels */}
          <div className="grid grid-cols-3 gap-6 mb-6">
            <Card className="bg-zinc-800/50 border border-zinc-700 rounded-xl p-4">
              <CardContent className="p-0">
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="w-6 h-6 text-blue-500" />
                  <span className="text-sm text-zinc-400">Sales Today</span>
                </div>
                <h4 className="text-lg font-semibold">$12,430</h4>
              </CardContent>
            </Card>

            <Card className="bg-zinc-800/50 border border-zinc-700 rounded-xl p-4">
              <CardContent className="p-0">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-6 h-6 text-blue-500" />
                  <span className="text-sm text-zinc-400">New Leads</span>
                </div>
                <h4 className="text-lg font-semibold">87</h4>
              </CardContent>
            </Card>

            <Card className="bg-zinc-800/50 border border-zinc-700 rounded-xl p-4">
              <CardContent className="p-0">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-6 h-6 text-blue-500" />
                  <span className="text-sm text-zinc-400">Tasks Pending</span>
                </div>
                <h4 className="text-lg font-semibold">24</h4>
              </CardContent>
            </Card>
          </div>

          {/* Main Dashboard Table */}
          <div className="overflow-x-auto rounded-xl border border-zinc-700 bg-zinc-800/40 p-4">
            <table className="w-full text-left table-auto">
              <thead>
                <tr className="border-b border-zinc-700">
                  <th className="py-2 px-3 text-zinc-400 text-sm">Customer</th>
                  <th className="py-2 px-3 text-zinc-400 text-sm">Status</th>
                  <th className="py-2 px-3 text-zinc-400 text-sm">
                    Last Contact
                  </th>
                  <th className="py-2 px-3 text-zinc-400 text-sm">Value</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    name: "pushparaj shah",
                    status: "Active",
                    last: "2026-03-28",
                    value: "$1,200",
                  },
                  {
                    name: "Anuj Chaudhary",
                    status: "Pending",
                    last: "2026-03-27",
                    value: "$3,400",
                  },
                  {
                    name: "Bishal chaudhary",
                    status: "Active",
                    last: "2026-03-26",
                    value: "$2,100",
                  },
                  {
                    name: "Ranjit Singh",
                    status: "Inactive",
                    last: "2026-03-25",
                    value: "$900",
                  },
                ].map((row, i) => (
                  <tr
                    key={i}
                    className="border-b border-zinc-700 hover:bg-zinc-700/20 transition"
                  >
                    <td className="py-2 px-3">{row.name}</td>
                    <td className="py-2 px-3">{row.status}</td>
                    <td className="py-2 px-3">{row.last}</td>
                    <td className="py-2 px-3">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
