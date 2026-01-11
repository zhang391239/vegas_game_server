"use client"
import {http} from "@/lib/request";
import React, {useEffect} from "react";

export default function Home() {
  const [apiStatus, setApiStatus] = React.useState<boolean>(false);
  useEffect(()=>{
    http.get<any>("/api/status").then((res)=>{
      setApiStatus(res.data);
    })
  },[])
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      当前接口状态:{apiStatus.toString()}
    </div>
  );
}
