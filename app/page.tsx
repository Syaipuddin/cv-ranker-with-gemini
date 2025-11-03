"use client"
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Dispatch, ReactNode, SetStateAction, useEffect, useState } from "react";

interface inputProps {
  role: string;
  skills: { skill: string; score: number }[];
  cvs?: File[];
}

function SkillInputRow({setIndexToDelete, keyNumber, setInput, input}) {

  return(
    <div className="w-full flex justify-between gap-2">
      <input 
        onChange={(e)=> setInput(prevState => (
          {...prevState, skills: prevState.skills.map((s,i)=> i === keyNumber ? {...s,  skill: e.target.value} : s
         ), 
        }))
      } 
          value={input?.skill} 
        className="w-1/2 border-1 border-zinc-200 bg-zinc-50 rounded py-1 px-3 text-sm" type="text" placeholder="Input qualification needed"/>
      <input 
        onChange={(e)=> setInput(prevState => (
          {...prevState, skills: prevState.skills.map((s,i)=> i === keyNumber ? {...s,  score: Number(e.target.value)} : s
         ), 
        }))
      } 
        className="w-1/2 border-1 border-zinc-200 bg-zinc-50 rounded py-1 px-3 text-sm" type="text" placeholder="Input Score (%)"/>
      <a onClick={(e)=>setIndexToDelete(keyNumber)} className="text-red-500 font-bold cursor-pointer flex items-center justify-center">
          <Image
          className="font-red-400 antialiased" 
          src="/trash-red.svg"
          alt="Delete"
          width={18}
          height={18}
          priority
        />
      </a>
    </div>
  )
}

function AddSkillInputRow({setInput, input}) {
  
  return(
     <a
        onClick={(e)=>setInput((prevState)=>({...prevState, skills: [...prevState.skills, {skill: "", score: 0}]}))}
        className="w-full border-1 border-dashed border-zinc-400 bg-zinc-50 text-center rounded text-zinc-400 cursor-pointer">+</a>
  ) 
}
  

export default function Home() {

  const router = useRouter();
  const [input, setInput] = useState<inputProps>({
    role: "",
    skills: [
      { skill: "", score: 0 },
    ],
    cvs: []
  });
  const [isPost, setIsPost] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);

  const [indexToDelete, setIndexToDelete] = useState<number | null>(null);

  useEffect(()=> {

    if (indexToDelete != undefined && input.skills.length > 1) {
      setInput(prevState => ({
        ...prevState,
        skills: prevState.skills.filter((_, index) => index !== indexToDelete)
      }));

      setIndexToDelete(undefined);
    }

    if (isPost) {
      // Post request logic here
      console.log("Posting data:", input);

      let formData = new FormData();
      formData.append("role", input.role);
      formData.append("weights", JSON.stringify(input.skills));

      if (!input.cvs) setIsError(true);

      if (input.cvs) {
        input.cvs.forEach((file) => {
          formData.append("cvs", file); // "files" is the field name for your backend
        });
      } else {
        setIsError(true);
      }

      fetch("http://10.10.55.30:5000/rank-cv", {
        method: "POST",
        body: formData,
      })
      .then(async (res) => {
        const response = await res.json();
        localStorage.setItem('cv-rank-data', JSON.stringify(response));
        router.push("/rank");
      }).catch((err) => {
        
        console.error("Error posting data:", err);
        setIsError(true);
      });

      // setInput({
      //   role: "",
      //   skills: [
      //     { skill: "", score: 0 },
      //   ],
      // })
      
      setIsPost(false);
    }


  }, [isPost, input, indexToDelete])

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center gap-4 py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert antialiased"
          src="/ri_gemini-fill.svg"
          alt="Next.js logo"
          width={60}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Rank your candidates CV using AI.
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Upload your CV to get an AI-powered ranking and feedback to help you land the best member for your team
          </p>
        </div>

        <div className="w-full py-2 flex flex-col gap-6 ">

          <div className="flex flex-col w-full gap-2">
            <p className="font-semibold">CV</p>
            <div className="border-2 border-dashed border-zinc-200 bg-zinc-50 text-center dark:border-zinc-700 dark:bg-zinc-800 rounded">
              <label htmlFor="cv-upload" className="flex flex-col items-center justify-center py-4 px-4 cursor-pointer">
                  <Image
                    className="dark:invert antialiased"
                    src="/file-up.svg"
                    alt="Next.js logo"
                    width={20}
                    height={20}
                    priority
                  />
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2">
                  {input.cvs.length > 0
                    ? `${input.cvs.length} file${input.cvs.length > 1 ? "s" : ""} selected`
                    : "Click or drag CV files here"}
                </p>
              </label>
              <input id="cv-upload" className="hidden" 
                type="file" multiple
                onChange={(e) => {
                  const files = e.target.files ? Array.from(e.target.files) : [];
                  setInput((prev) => ({ ...prev, cvs: files }));
                }}
                />
            </div>
          </div>

          <div className="w-full flex flex-col gap-2">
            <p className="font-semibold">Role</p>
            <input className="w-full border-1 border-zinc-200 bg-zinc-50 rounded py-1 px-3 text-sm" 
            onChange={(e)=> setInput(prevState => ({...prevState, role: e.target.value}))}
            value={input.role ?? ""}
            type="text" placeholder="Please type the role you are looking for"/>
          </div>

          <div className="w-full flex flex-col gap-2">
            <p className="font-semibold w-full border-b-1 border-zinc-200 pb-2">Skills & Scores</p>
            <div className="w-full flex justify-between">
              <p className="w-1/2 text-sm">Skill</p>
              <p className="w-1/2 text-sm px-1">Score</p>
            </div>

            <div className="w-full flex flex-col gap-3">
              {input.skills.map((e, x) => <SkillInputRow key={x.toString()} keyNumber={x} input={e} setIndexToDelete={setIndexToDelete} setInput={setInput} /> )}
              <AddSkillInputRow setInput={setInput} input={input} />
            </div>

          </div>
        </div>

        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            // href="/rank"
            onClick={(e)=> setIsPost(true)}
            rel="noopener noreferrer"
          >
            Submit
          </a>
        </div>
      </main>
    </div>
  );
}
