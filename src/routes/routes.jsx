
import { createBrowserRouter } from "react-router";
import Root from "../layout/Root";
import Home from "../Pages/Home/Home/Home";
import Coverage from "../Pages/Coverage/Coverage";
import AuthLayout from "../layout/AuthLayout/AuthLayout";
import Login from "../Pages/Auth/Login/Login";
import Register from "../Pages/Auth/Register/Register";
import PrivateRouts from "./PrivateRouts";
import Rider from "../Pages/Auth/Rider/Rider";
import SendParcel from "../Pages/Send-Parcel/SendParcel";
import DeshBord from "../layout/DeshBord";
import MyParcel from "../Pages/DeshBord/MyParcel/MyParcel";
import Payment from "../Pages/DeshBord/MyParcel/Payment/Payment";
import PaymentCancel from "../Pages/DeshBord/MyParcel/Payment/PaymentCancel";
import PaymentSuccessFul from "../Pages/DeshBord/MyParcel/Payment/PaymentSuccessFul";


export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children:[{
      index:true,
      Component: Home
    },
   {
    path: '/rider',
    element: <PrivateRouts><Rider/></PrivateRouts>
   },
   {
    path: '/send-parcel',
    element: <PrivateRouts><SendParcel></SendParcel></PrivateRouts>,
     loader: ()=> fetch('/warehouses.json').then(res => res.json())
    
   },
    {
      path: '/coverage',
      Component: Coverage,
      loader: ()=> fetch('/warehouses.json').then(res => res.json())
    }
  ]
  },
  {
    path: '/',
    Component: AuthLayout,
    children:[
      {
        path: '/login',
        Component: Login
      },
      {
        path: '/register',
        Component: Register
      }
    ]
  },
  {
    path: 'deshbord',
    element: <PrivateRouts><DeshBord></DeshBord></PrivateRouts>,
    children:[
      {
        path: 'my-parcel',
        Component: MyParcel
      },
      {
        path: 'payment/:parcelId',
        Component: Payment,
      },
      {
        path: 'payment-success',
        Component: PaymentSuccessFul
      },
      {
        path: 'payment-canceled',
        Component : PaymentCancel
      }
    ]
  }
]);