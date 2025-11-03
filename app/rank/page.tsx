"use client"
import Image from "next/image";
import { Dispatch, ReactNode, SetStateAction, useEffect, useState } from "react";

export default function Rank() {

    const [rank, setRank] = useState<Array<{name: string, score: number, rank: number}>>([
        {name: "", score: 0, rank: 0},
    ]);

    const ranks = rank.map((r, index)=> (
        <div key={index} className="flex w-full py-2 px-4 odd:bg-zinc-100 dark:odd:bg-zinc-900">
            <p className="w-1/6">{index + 1}.</p>  
            <p className="w-3/6">{r.name}</p>
            <p className="w-2/6">{r.score}</p>
        </div>
    ))

    useEffect(() => {
        const storedRanks = localStorage.getItem('cv-rank-data');
        const jsonStoredRanks = storedRanks ? JSON.parse(storedRanks) : null;
        if (jsonStoredRanks) {
            setRank(jsonStoredRanks);
        }

    }, []);

    return (
    
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <main className="flex min-h-screen w-full max-w-3xl flex-col items-center gap-10 py-32 px-16 bg-white dark:bg-black sm:items-start">
            
                <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
                    <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
                    Below the CV's ranked based on your criteria
                    </h1>
                </div>

                <div className="w-full cv-ranks">
                    <div className="flex w-full border-t-2 border-b-2 border-zinc-300 py-2 px-4 font-medium bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                        <p className="w-1/6">No.</p>
                        <p className="w-3/6">Candidate Name</p>
                        <p className="w-2/6">Score</p>
                    </div>

                    {ranks}
                </div>
    
            </main>
        </div>
    )
}