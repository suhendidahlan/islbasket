"use client";
import { nilaiSup } from "@prisma/client";
import React, { useEffect, useState } from "react";
import { getDataNilaiSupTest } from "./data";
import axios, { Axios } from "axios";

const SearchPage = () => {
  const [list, setList] = useState<nilaiSup[]>([]);
  const [search, setSearch] = useState("");
  const data = list;

  const fetchData = async () => {
    const { response }: any = await axios.get<nilaiSup[]>(
      `/api/supportiveTest/${search}`,
      {
        params: {
          search: search,
        },
      }
    );
    setList(response);
  };
  const handleSubmit = () => {
    fetchData();
  };
  useEffect(() => {
    fetchData();
  }, []);

  console.log(list);
  return (
    <div className="">
      <div className="">
        <input
          type="text"
          className="mx-2 bg-slate-100 rounded-md p-2"
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={handleSubmit}>Search</button>
      </div>
      <div className=""></div>
    </div>
  );
};

export default SearchPage;
