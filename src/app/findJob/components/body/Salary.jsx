"use client";
import React, { useState } from 'react'

const Salary = ({salary, setSalary}) => {
    
  return (
    <div>
      <input type="range" min={30} max={1000} value={salary} onChange={(e) => {setSalary(e.target.value)}} className="w-full"/>
    </div>
  )
}

export default Salary
