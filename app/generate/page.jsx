"use client";
import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useSearchParams } from "next/navigation";

const Generate = () => {
  // Corrected hook: use useSearchParams for URL query parameters
  const searchParams = useSearchParams();

  const [links, setLinks] = useState([{ link: "", linktext: "" }]);
  const [handle, setHandle] = useState(searchParams.get("handle") || "");
  const [pics, setPics] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Update link/linktext in the array
  const handleLinkChange = (index, field, value) => {
    const updatedLinks = [...links];
    updatedLinks[index][field] = value;
    setLinks(updatedLinks);
  };

  // Add a new empty link input set
  const addNewLinkBlock = () => {
    setLinks([...links, { link: "", linktext: "" }]);
  };

  // Submit all links and create Bitree
  const addLink = async () => {
    if (!handle.trim()) {
      toast.warning("Please enter a handle.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:3000/api/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          handle,
          pics,
          links, // send all links at once
        }),
      });

      const result = await response.json();

      if (result.success) {
        toast.success(result.message || "Bitree created successfully!");
        setHandle("");
        setLinks([{ link: "", linktext: "" }]);
        setPics("");
      } else {
        toast.error(result.message || "Failed to create Bitree.");
      }
    } catch (err) {
      toast.error("Something went wrong while creating Bitree.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-sky-700 min-h-screen max-h-screen overflow-y-auto grid grid-cols-2">
      {/* Left Form Section */}
      <div className="col1 flex items-center justify-center flex-col gap-6 p-6 mt-17">
        <h1 className="font-serif text-6xl text-amber-300 mt-10">
          Create Your Bitree
        </h1>

        {/* Step 1: Handle */}
        <div className="item flex flex-col gap-2 w-full max-w-xl">
          <h2 className="font-semibold text-2xl text-white text-left">
            Step 1: Claim Your Handle
          </h2>
          <input
            type="text"
            value={handle}
            onChange={(e) => setHandle(e.target.value)}
            className="px-4 py-2 rounded-lg bg-white w-full border border-black focus:outline-pink-300"
            placeholder="Choose a Handle"
          />
        </div>

        {/* Step 2: Links */}
        <div className="item flex flex-col gap-2 w-full max-w-xl">
          <h2 className="font-semibold text-2xl text-white text-left">
            Step 2: Add Links
          </h2>

          {links.map((item, index) => (
            <div key={index} className="flex flex-col gap-2">
              <input
                type="text"
                value={item.linktext}
                onChange={(e) =>
                  handleLinkChange(index, "linktext", e.target.value)
                }
                className="bg-white font-semibold px-5 py-3 rounded-lg border border-black focus:outline-pink-300 w-full"
                placeholder="Enter link text"
              />
              <input
                type="text"
                value={item.link}
                onChange={(e) =>
                  handleLinkChange(index, "link", e.target.value)
                }
                className="bg-white font-semibold px-5 py-3 rounded-lg border border-black focus:outline-pink-300 w-full"
                placeholder="Enter link URL"
              />
            </div>
          ))}

          <button
            className="mt-4 p-3 bg-white text-black rounded-lg border border-black hover:bg-black hover:text-white font-semibold"
            onClick={addNewLinkBlock}
          >
            + Add Another Link
          </button>
        </div>

        {/* Step 3: Picture */}
        <div className="item flex flex-col gap-2 w-full max-w-xl">
          <h2 className="font-semibold text-2xl text-white">
            Step 3: Add Picture and Finalize
          </h2>
          <input
            type="text"
            value={pics}
            onChange={(e) => setPics(e.target.value)}
            placeholder="Enter picture URL"
            className="bg-white font-semibold px-5 py-3 rounded-lg border border-black focus:outline-pink-300 w-full"
          />
          <button
            className="p-4 bg-black text-white rounded-lg w-auto hover:bg-white hover:text-black font-semibold mt-2"
            onClick={addLink}
            disabled={isLoading}
          >
            {isLoading ? "Creating Bitree..." : "Create Your Bitree"}
          </button>
        </div>
      </div>

      {/* Right Image Preview */}
      <div className="col2 w-full h-screen">
        <img
          src="/banner-2.png"
          className="h-full object-contain"
          alt="Banner"
        />
        <ToastContainer />
      </div>
    </div>
  );
};

export default Generate;
