"use client";

import { useState, useRef } from "react";

export function MultiFileUpload({ required = true }: { required?: boolean }) {
  const [fileCount, setFileCount] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    setFileCount(files ? files.length : 0);
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-neutral-400 text-[10px] font-semibold tracking-wider uppercase">Upload Photos (Max 10)</label>
      <div className="relative">
        <input 
          ref={inputRef}
          name="image" 
          type="file" 
          accept="image/*"
          multiple
          required={required}
          onChange={handleFileChange}
          className="bg-black border border-neutral-800 rounded-lg px-4 py-3 text-white text-xs focus:outline-none focus:border-white transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-[10px] file:font-black file:uppercase file:bg-white file:text-black hover:file:bg-neutral-200 cursor-pointer w-full"
        />
        {fileCount > 0 && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
            <span className="text-[10px] font-black uppercase tracking-widest bg-white text-black px-2 py-1 rounded">
              {fileCount} {fileCount === 1 ? 'FILE' : 'FILES'} SELECTED
            </span>
          </div>
        )}
      </div>
      <p className="text-[10px] text-neutral-500 uppercase tracking-widest mt-1">
        {fileCount === 0 
          ? "Select up to 10 photos simultaneously (Hold Shift/Cmd)" 
          : "Verified. Your photos are ready for the repository."}
      </p>
    </div>
  );
}
