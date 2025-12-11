"use client";
import { useState } from "react";
import { User } from "../corelogic/userStore";
import taskStore from "../corelogic/todo";

import { useRouter } from "next/navigation";

export default function Home() {
  const [id, setId] = useState("");
  const [Task, setTask] = useState("");
  const [date, setDate] = useState("");
  const { addTask } = taskStore();
  const { tasks } = taskStore();
  const { deleteTask } = taskStore();
  const router = useRouter();
  const email = User((state) => state.email);
  return (
    <div className="  justify-center  flex w-full ">
      <div className=" w-1/2 h-[700px]  bg-cyan-200 flex flex-col  items-center   p-4 rounded-4xl ">
        <p className="font-bold text-5xl   text-amber-700">DashBoard</p>
        <p className="text-xl text-black mt-5">
          email:<span className="font-semibold">{email}</span>
        </p>
        <div>
          <div className="flex flex-col text-black  border-gray-500 border  p-4  m-4 w-lg bg-pink-100 rounded-2xl">
            <input
              className="text-black border border-gray-500 p-2 my-2 rounded-lg"
              placeholder="Id"
              type="text"
              onChange={(event) => {
                setId(event.target.value);
              }}
            />
            <input
              className="text-black border-2 border-gray-500 p-2 my-2 rounded-lg"
              placeholder="Task"
              type="text"
              onChange={(event) => {
                setTask(event.target.value);
              }}
            />
            <input
              className="text-black border-2 border-gray-500  p-2 my-2 rounded-lg"
              placeholder="Date"
              type="date"
              onChange={(event) => {
                setDate(event.target.value);
              }}
            />
            <button
              className=" bg-amber-200  p-2 my-2 rounded-2xl hover:bg-amber-400 text-black"
              onClick={(event) => {
                console.log(id);
                console.log(Task);
                console.log(date);
                addTask({
                  key: id,
                  id: id,
                  task: Task,
                  date: date,
                });
              }}
            >
              Add Task
            </button>
          </div>
        </div>
        <p className="text-2xl font-bold  text-black mt-5">Todo List</p>
        <div>
          {tasks.map((task) => {
            return (
              <div className="flex flex-row text-gray-600  border-2  p-4  m-4 w-lg  rounded-2xl  flex-wrap  justify-between">
                <div>
                  <div>
                    id:
                    <span className="font-semibold text-blue-900">
                      {" "}
                      {task.id}
                    </span>{" "}
                  </div>
                  <div>
                    Task :
                    <span className="font-extrabold text-blue-900">
                      {" "}
                      {task.task}
                    </span>
                  </div>
                  <div>
                  </div>
                </div>
                <div>
                  <button
                    className="text-white  px-3 py-1 rounded-xl bg-blue-950"
                    onClick={() => {
                      deleteTask(task.id);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
