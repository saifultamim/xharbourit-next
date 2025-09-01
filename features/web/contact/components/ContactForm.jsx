"use client";
import React from "react";
import { Input } from "@/components/ui/Input";
import Label from "@/components/ui/Label";
import Button from "@/components/ui/Button";
import { useState } from "react";

const ContactForm = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState("");

  const handleSelect = (value) => {
    setSelectedValue(value);
    setIsOpen(false);
  };
  return (
    <div>
      <form className="space-y-3 montserrat">
        <div>
          <Label>NAME</Label>
          <Input type="text" name="name" className="w-full mt-1" />
        </div>
        <div>
          <Label>EMAIL ID</Label>
          <Input type="email" name="email" className="w-full mt-1" />
        </div>
        <div>
          <Label>CONTACT</Label>
          <Input type="text" name="address" className="w-full mt-1" />
        </div>
        <div>
          <Label>DEPARTMENT</Label>

          <div className="relative">
            <Input
              type="text"
              name="project"
              defaultValue={selectedValue}
              className="w-full mt-1"
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              style={{ transform: "rotate(90deg)", cursor: "pointer" }}
              className="absolute top-4 right-4"
              onClick={() => setIsOpen(!isOpen)}
            >
              <path d="M10 20A10 10 0 1 0 0 10a10 10 0 0 0 10 10zM8.711 4.3l5.7 5.766L8.7 15.711l-1.4-1.422 4.289-4.242-4.3-4.347z" />
            </svg>

            {isOpen && (
              <div className="absolute top-12 right-0 w-full bg-white border border-gray-300 shadow-md rounded-md z-10">
                <ul className="p-2">
                  <li
                    className="p-2 hover:bg-gray-200 cursor-pointer"
                    onClick={() => handleSelect("Category 1")}
                  >
                    Category 1
                  </li>
                  <li
                    className="p-2 hover:bg-gray-200 cursor-pointer"
                    onClick={() => handleSelect("Category 2")}
                  >
                    Category 2
                  </li>
                  <li
                    className="p-2 hover:bg-gray-200 cursor-pointer"
                    onClick={() => handleSelect("Category 3")}
                  >
                    Category 3
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <Label>MESSAGE</Label>
          <textarea
            id="education"
            name="Message"
            className={`h-32 md:h-44 shadow-md shadow-gray-400 border border-gray-100 rounded-lg px-3 py-3 focus:border focus:border-greenBlue focus:outline-none`}
          ></textarea>
        </div>

        <div className="pt-6 md:pt-5 montserrat">
          <Button
            className="bg-secondary text-xs py-3 shadow-btn"
          >
            SUBMIT
          </Button>
          <Button className="bg-richBlue mt-4 text-xs py-3 shadow-btn">
            LOG IN / SIGN UP
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
