import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", sales: 10000 },
  { month: "Feb", sales: 15000 },
  { month: "Mar", sales: 20000 },
  { month: "Apr", sales: 25000 },
  { month: "May", sales: 30000 },
  { month: "Jun", sales: 35000 },
];

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-center mb-8">
        Predictive Analytics Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-gray-500">Current Revenue</h2>
          <p className="text-3xl font-bold">35,000</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-gray-500">Predicted Growth</h2>
          <p className="text-3xl font-bold text-green-600">+18%</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-gray-500">Forecast Sales</h2>
          <p className="text-3xl font-bold text-blue-600">42,000</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-gray-500">Model Accuracy</h2>
          <p className="text-3xl font-bold text-orange-500">92%</p>
        </div>

      </div>

      <div className="bg-white p-6 rounded-2xl shadow mb-8">

        <h2 className="text-2xl font-bold mb-4">
          Historical Sales Prediction
        </h2>

        <div className="h-96">

          <ResponsiveContainer width="100%" height="100%">

            <LineChart data={data}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="sales"
                stroke="#2563eb"
                strokeWidth={4}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      </div>

      <div className="bg-white p-6 rounded-2xl shadow">

        <h2 className="text-2xl font-bold mb-4">
          Predictive Insights
        </h2>

        <ul className="list-disc pl-6 space-y-2 text-gray-700">

          <li>
            Sales are expected to increase steadily over upcoming months.
          </li>

          <li>
            Historical trends indicate strong revenue growth.
          </li>

          <li>
            Forecast accuracy achieved 92% based on historical analysis.
          </li>

          <li>
            Business demand is projected to rise in the next quarter.
          </li>

        </ul>

      </div>
    </div>
  );
}

export default App;