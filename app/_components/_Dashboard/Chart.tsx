"use client";
import React from "react";
import styles from "./Chart.module.css";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis } from "recharts";

interface Props {
  open: number;
  inProgress: number;
  closed: number;
}



function Chart({ closed, inProgress, open }: Props) {
  const data = [
    {
      label: "Open",
      value: open,
    },
    {
      label: "In Progress",
      value: inProgress,
    },
    {
      label: "Closed",
      value: closed,
    },
  ];
  return (
    <div className={styles.chartContainer}>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart width={150} height={40} data={data}>
          <XAxis dataKey='label' />
          <YAxis  />
          <Bar
            dataKey='value'
            style={{ fill: "var(--secondary--color)" }}
            barSize={60}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
export default Chart;
