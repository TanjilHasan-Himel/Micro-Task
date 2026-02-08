import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DashboardLayout from "./layouts/DashboardLayout";
import PrivateRoute from "./routes/PrivateRoute";

// Worker Pages
import WorkerHome from "./pages/Dashboard/Worker/WorkerHome";
import TaskList from "./pages/Dashboard/Worker/TaskList";
import TaskDetails from "./pages/Dashboard/Worker/TaskDetails";
import MySubmissions from "./pages/Dashboard/Worker/MySubmissions";
import Withdrawals from "./pages/Dashboard/Worker/Withdrawals";

// Buyer Pages
import BuyerHome from "./pages/Dashboard/Buyer/BuyerHome";
import AddTask from "./pages/Dashboard/Buyer/AddTask";
import MyTasks from "./pages/Dashboard/Buyer/MyTasks";
import PurchaseCoin from "./pages/Dashboard/Buyer/PurchaseCoin";
import PaymentHistory from "./pages/Dashboard/Buyer/PaymentHistory";

// Admin Pages
import AdminHome from "./pages/Dashboard/Admin/AdminHome";
import ManageUsers from "./pages/Dashboard/Admin/ManageUsers";
import ManageTasks from "./pages/Dashboard/Admin/ManageTasks";
import WithdrawRequests from "./pages/Dashboard/Admin/WithdrawRequests";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
    ],
  },
  {
    path: "/dashboard",
    element: <PrivateRoute><DashboardLayout /></PrivateRoute>,
    children: [
      // Worker Routes
      { path: "worker", element: <WorkerHome /> },
      { path: "worker/tasklist", element: <TaskList /> },
      { path: "worker/task/:id", element: <TaskDetails /> },
      { path: "worker/submissions", element: <MySubmissions /> },
      { path: "worker/withdrawals", element: <Withdrawals /> },

      // Buyer Routes
      { path: "buyer", element: <BuyerHome /> },
      { path: "buyer/add-task", element: <AddTask /> },
      { path: "buyer/my-tasks", element: <MyTasks /> },
      { path: "buyer/purchase-coin", element: <PurchaseCoin /> },
      { path: "buyer/payment-history", element: <PaymentHistory /> },

      // Admin Routes
      { path: "admin", element: <AdminHome /> },
      { path: "admin/manage-users", element: <ManageUsers /> },
      { path: "admin/manage-tasks", element: <ManageTasks /> },
      { path: "admin/withdraw-requests", element: <WithdrawRequests /> }, // Added route logic
    ]
  },
]);

function App() {
  return (
    <RouterProvider router={router} />
  );
}

export default App;
