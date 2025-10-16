"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Select from "react-select";
import { toast, Toaster } from "react-hot-toast";

const countryOptions = [
  {
    value: "ae",
    label: <span className="text-[#FFFFFF] w-8 text-sm">+971</span>,
    code: "+971",
  },
  {
    value: "ar",
    label: <span className="text-[#FFFFFF] w-8 text-sm">+54</span>,
    code: "+54",
  },
  {
    value: "au",
    label: <span className="text-[#FFFFFF] w-8 text-sm">+61</span>,
    code: "+61",
  },
  {
    value: "at",
    label: <span className="text-[#FFFFFF] text-sm">+43</span>,
    code: "+43",
  },
  {
    value: "bh",
    label: <span className="text-[#FFFFFF] text-sm">+973</span>,
    code: "+973",
  },
  {
    value: "be",
    label: <span className="text-[#FFFFFF] text-sm">+32</span>,
    code: "+32",
  },
  {
    value: "br",
    label: <span className="text-[#FFFFFF] text-sm">+55</span>,
    code: "+55",
  },
  {
    value: "ca",
    label: <span className="text-[#FFFFFF] text-sm">+1</span>,
    code: "+1",
  },
  {
    value: "cl",
    label: <span className="text-[#FFFFFF] text-sm">+56</span>,
    code: "+56",
  },
  {
    value: "co",
    label: <span className="text-[#FFFFFF] text-sm">+57</span>,
    code: "+57",
  },
  {
    value: "cr",
    label: <span className="text-[#FFFFFF] text-sm">+506</span>,
    code: "+506",
  },
  {
    value: "de",
    label: <span className="text-[#FFFFFF] text-sm">+49</span>,
    code: "+49",
  },
  {
    value: "do",
    label: <span className="text-[#FFFFFF] text-sm">+1</span>,
    code: "+1",
  },
  {
    value: "gt",
    label: <span className="text-[#FFFFFF] text-sm">+502</span>,
    code: "+502",
  },
  {
    value: "in",
    label: <span className="text-[#FFFFFF] text-sm">+91</span>,
    code: "+91",
  },
  {
    value: "ie",
    label: <span className="text-[#FFFFFF] text-sm">+353</span>,
    code: "+353",
  },
  {
    value: "il",
    label: <span className="text-[#FFFFFF] text-sm">+972</span>,
    code: "+972",
  },
  {
    value: "it",
    label: <span className="text-[#FFFFFF] text-sm">+39</span>,
    code: "+39",
  },
  {
    value: "jm",
    label: <span className="text-[#FFFFFF] text-sm">+1</span>,
    code: "+1",
  },
  {
    value: "jp",
    label: <span className="text-[#FFFFFF] text-sm">+81</span>,
    code: "+81",
  },
  {
    value: "ke",
    label: <span className="text-[#FFFFFF] text-sm">+254</span>,
    code: "+254",
  },
  {
    value: "kw",
    label: <span className="text-[#FFFFFF] text-sm">+965</span>,
    code: "+965",
  },
  {
    value: "lu",
    label: <span className="text-[#FFFFFF] text-sm">+352</span>,
    code: "+352",
  },
  {
    value: "mx",
    label: <span className="text-[#FFFFFF] text-sm">+52</span>,
    code: "+52",
  },
  {
    value: "nl",
    label: <span className="text-[#FFFFFF] text-sm">+31</span>,
    code: "+31",
  },
  {
    value: "ng",
    label: <span className="text-[#FFFFFF] text-sm">+234</span>,
    code: "+234",
  },
  {
    value: "no",
    label: <span className="text-[#FFFFFF] text-sm">+47</span>,
    code: "+47",
  },
  {
    value: "nz",
    label: <span className="text-[#FFFFFF] text-sm">+64</span>,
    code: "+64",
  },
  {
    value: "om",
    label: <span className="text-[#FFFFFF] text-sm">+968</span>,
    code: "+968",
  },
  {
    value: "pa",
    label: <span className="text-[#FFFFFF] text-sm">+507</span>,
    code: "+507",
  },
  {
    value: "pe",
    label: <span className="text-[#FFFFFF] text-sm">+51</span>,
    code: "+51",
  },
  {
    value: "ph",
    label: <span className="text-[#FFFFFF] text-sm">+63</span>,
    code: "+63",
  },
  {
    value: "pl",
    label: <span className="text-[#FFFFFF] text-sm">+48</span>,
    code: "+48",
  },
  {
    value: "pt",
    label: <span className="text-[#FFFFFF] text-sm">+351</span>,
    code: "+351",
  },
  {
    value: "py",
    label: <span className="text-[#FFFFFF] text-sm">+595</span>,
    code: "+595",
  },
  {
    value: "qa",
    label: <span className="text-[#FFFFFF] text-sm">+974</span>,
    code: "+974",
  },
  {
    value: "sa",
    label: <span className="text-[#FFFFFF] text-sm">+966</span>,
    code: "+966",
  },
  {
    value: "se",
    label: <span className="text-[#FFFFFF] text-sm">+46</span>,
    code: "+46",
  },
  {
    value: "sg",
    label: <span className="text-[#FFFFFF] text-sm">+65</span>,
    code: "+65",
  },
  {
    value: "ch",
    label: <span className="text-[#FFFFFF] text-sm">+41</span>,
    code: "+41",
  },
  {
    value: "za",
    label: <span className="text-[#FFFFFF] text-sm">+27</span>,
    code: "+27",
  },
  {
    value: "kr",
    label: <span className="text-[#FFFFFF] text-sm">+82</span>,
    code: "+82",
  },
  {
    value: "es",
    label: <span className="text-[#FFFFFF] text-sm">+34</span>,
    code: "+34",
  },
  {
    value: "th",
    label: <span className="text-[#FFFFFF] text-sm">+66</span>,
    code: "+66",
  },
  {
    value: "ug",
    label: <span className="text-[#FFFFFF] text-sm">+256</span>,
    code: "+256",
  },
  {
    value: "gb",
    label: <span className="text-[#FFFFFF] text-sm">+44</span>,
    code: "+44",
  },
  {
    value: "us",
    label: <span className="text-[#FFFFFF] text-sm">+1</span>,
    code: "+1",
  },
  {
    value: "uy",
    label: <span className="text-[#FFFFFF] text-sm">+598</span>,
    code: "+598",
  },
  {
    value: "ve",
    label: <span className="text-[#FFFFFF] text-sm">+58</span>,
    code: "+58",
  },
];
const customStyles = {
  control: (base: any) => ({
    ...base,
    backgroundColor: "#383838",
    border: "none",
    borderRadius: "7px",
    minWidth: "70px",
    boxShadow: "none",
    minHeight: "unset",
    marginRight: "10px",
    color: "white",
    padding: "2px",
  }),
  valueContainer: (base: any) => ({
    ...base,
    padding: 0,
  }),
  menu: (base: any) => ({
    ...base,
    zIndex: 9999,
    backgroundColor: "#201f1f",
  }),
  option: (base: any, state: { isFocused: any }) => ({
    ...base,
    backgroundColor: state.isFocused
      ? "#313c03" // <-- background on hover
      : "#201f1f", // <-- default background
    color: state.isFocused ? "#d0ff13" : "white", // <-- text color on hover
    cursor: "pointer",
  }),
};

interface ErrorState {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  about?: string;
  resume?: string;
}

export default function RoleApplicationModal({
  open,
  onClose,
  role,
  setAppliedRoles,
}: {
  open: boolean;
  onClose: () => void;
  role: { title: string; description: string };
  setAppliedRoles: React.Dispatch<React.SetStateAction<string[]>>;
}) {
  const [selectedCountry, setSelectedCountry] = useState(
    countryOptions.find((c) => c.code === "+61")
  );
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [about, setAbout] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [fileName, setFileName] = useState("");
  const [errors, setErrors] = useState<ErrorState>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!open) return null;

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open, onClose]);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(e.target.value.replace(/\D/g, ""));
    setErrors((prev) => ({ ...prev, phone: "" }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setResume(file);
      setFileName(file.name);
      setErrors((prev) => ({ ...prev, resume: "" }));
    }
  };

  const validate = () => {
    const newErrors: ErrorState = {};

    if (!firstName.trim()) {
      newErrors.firstName = "First name is required";
    } else if (firstName.length < 3) {
      newErrors.firstName = "First name must be at least 3 characters";
    }

    if (!lastName.trim()) {
      newErrors.lastName = "Last name is required";
    } else if (lastName.length < 3) {
      newErrors.lastName = "Last name must be at least 3 characters";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!phone) {
      newErrors.phone = "Phone number is required";
    } else if (phone.length < 6) {
      newErrors.phone = "Phone number is too short";
    }

    if (
      (role.title === "Athlete Beta Tester" ||
        role.title === "Coach Contributor") &&
      !about.trim()
    ) {
      newErrors.about = "About yourself is required";
    } else if (
      (role.title === "Athlete Beta Tester" ||
        role.title === "Coach Contributor") &&
      about.length < 10
    ) {
      newErrors.about = "Please write at least 10 characters";
    }

    if (
      !(
        role.title === "Athlete Beta Tester" ||
        role.title === "Coach Contributor"
      ) &&
      !resume
    ) {
      newErrors.resume = "Resume is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append(
        "type",
        role.title == "Sales & Partnerships Rep"
          ? "sales&partnerships"
          : role.title == "Marketing & Content Creator"
          ? "marketing&contentCreator"
          : role.title == "Coach Contributor"
          ? "coachContributor"
          : "athleteBetaTester"
      );
      formData.append("firstName", firstName);
      formData.append("lastName", lastName);
      formData.append("email", email);
      formData.append("contactNumber", `${selectedCountry?.code}${phone}`);

      if (
        role.title === "Athlete Beta Tester" ||
        role.title === "Coach Contributor"
      ) {
        formData.append("aboutYourself", about);
      } else if (resume) {
        formData.append("resume", resume);
      }

      const apiUrl =
        "https://performance-app-production.up.railway.app/landing-page/submit-career-form";

      const response = await fetch(apiUrl, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("API call failed");
      }

      // Reset form
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
      setAbout("");
      setResume(null);
      setFileName("");
      setSelectedCountry(countryOptions.find((c) => c.code === "+61"));

      // Update UI
      setAppliedRoles((prev) => [...new Set([...prev, role.title])]);
      onClose();

      toast.success("Application submitted successfully!");
    } catch (error) {
      toast.error("Failed to submit. Please try again.");
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* <Toaster position="top-center" /> */}
      <div
        className="bg-[#212121] flex flex-col items-center justify-start text-white p-6 lg:p-10 rounded-[40px] lg:max-w-2xl sm:w-full max-h-[100vh] overflow-y-auto  space-y-6 relative scrollbar-hide"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-10 text-white hover:text-gray-300"
        >
          <Image src={"/images/cross.png"} height={20} width={20} alt="cross" />
        </button>

        <div className="text-center space-y-2">
          <h3 className="text-xl lg:text-2xl font-bold">{role?.title}</h3>
          <p className="text-white/80 text-sm">{role?.description}</p>
        </div>

        <form className="space-y-4 w-full " onSubmit={handleSubmit}>
          <div className="grid w-full sm:grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="sm:col-span-2 lg:col-span-1 w-full">
              <input
                type="text"
                id="first name"
                style={{ backgroundColor: "rgba(255, 255, 255,0.13)" }}
                placeholder="First Name"
                className={`w-full px-4 py-2 rounded-[10px] font-medium text-lg outline-none text-[#FFFFFF] placeholder:opacity-[50%] ${
                  errors.firstName ? "border border-red-500" : ""
                }`}
                value={firstName}
                onChange={(e) => {
                  setFirstName(e.target.value);
                  setErrors((prev) => ({ ...prev, firstName: "" }));
                }}
              />
              {errors.firstName && (
                <p className="text-red-500 text-sm mt-[1px]">
                  {errors.firstName}
                </p>
              )}
            </div>

            <div className="sm:col-span-2 lg:col-span-1">
              <input
                type="text"
                id="last name"
                style={{ backgroundColor: "rgba(255, 255, 255,0.13)" }}
                placeholder="Last Name"
                className={`w-full px-4 py-2 rounded-[10px] font-medium text-lg outline-none text-[#FFFFFF] placeholder:opacity-[50%] ${
                  errors.lastName ? "border border-red-500" : ""
                }`}
                value={lastName}
                onChange={(e) => {
                  setLastName(e.target.value);
                  setErrors((prev) => ({ ...prev, lastName: "" }));
                }}
              />
              {errors.lastName && (
                <p className="text-red-500 text-sm mt-[1px]">
                  {errors.lastName}
                </p>
              )}
            </div>

            <div className="sm:col-span-2 lg:col-span-1">
              <input
                type="email"
                style={{ backgroundColor: "rgba(255, 255, 255,0.13)" }}
                placeholder="Email Address"
                className={`w-full px-4 py-2 rounded-[10px] font-medium text-lg outline-none text-[#FFFFFF] placeholder:opacity-[50%] ${
                  errors.email ? "border border-red-500" : ""
                }`}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((prev) => ({ ...prev, email: "" }));
                }}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-[1px]">{errors.email}</p>
              )}
            </div>

            <div className="sm:col-span-2 lg:col-span-1">
              <div
                className={`flex items-center font-medium text-lg rounded-[10px] text-[#FFFFFF] placeholder:opacity-[50%] px-2 py-2 ${
                  errors.phone ? "border border-red-500" : ""
                }`}
                style={{ backgroundColor: "rgba(255, 255, 255,0.13)" }}
              >
                <Select
                  options={countryOptions}
                  value={selectedCountry}
                  onChange={(val: any) => setSelectedCountry(val)}
                  styles={customStyles}
                  components={{ IndicatorSeparator: () => null }}
                  isSearchable={false}
                />
                <div className="relative flex-1">
                  <input
                    id="phone"
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={phone}
                    onChange={handlePhoneChange}
                    placeholder="Contact Number"
                    className="flex-1 outline-none font-medium text-lg w-[90%] bg-transparent text-[#FFFFFF] placeholder:opacity-[50%]"
                  />
                </div>
              </div>
              {errors.phone && (
                <p className="text-red-500 text-sm mt-[1px]">{errors.phone}</p>
              )}
            </div>

            {role?.title === "Athlete Beta Tester" ||
            role?.title === "Coach Contributor" ? (
              <div className="col-span-2">
                <textarea
                  placeholder="Tell us about yourself"
                  style={{ backgroundColor: "rgba(255, 255, 255,0.13)" }}
                  rows={3}
                  className={`w-full resize-none px-4 py-2 rounded-[10px] font-medium text-lg outline-none text-[#FFFFFF] placeholder:opacity-[50%] ${
                    errors.about ? "border border-red-500" : ""
                  }`}
                  value={about}
                  onChange={(e) => {
                    setAbout(e.target.value);
                    setErrors((prev) => ({ ...prev, about: "" }));
                  }}
                />
                {errors.about && (
                  <p className="text-red-500 text-sm mt-[0px]">
                    {errors.about}
                  </p>
                )}
              </div>
            ) : (
              <div className="col-span-2">
                <label
                  className={`font-medium text-lg rounded-[10px] flex items-center justify-between px-4 py-2 cursor-pointer ${
                    errors.resume ? "border border-red-500" : ""
                  }`}
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.13)",
                    color: "rgba(255, 255, 255, 0.5)",
                  }}
                >
                  {fileName ? (
                    <span
                      style={{ color: "rgba(255, 255, 255, 1)" }}
                      className="w-[95%]"
                    >
                      {fileName}
                    </span>
                  ) : (
                    <span style={{ color: "rgba(255, 255, 255, 0.3)" }}>
                      Upload Resume
                    </span>
                  )}
                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <Image
                    src="/images/link.png"
                    alt="attachment icon"
                    height={14}
                    width={14}
                    className="text-white"
                  />
                </label>
                {errors.resume && (
                  <p className="text-red-500 text-sm mt-1">{errors.resume}</p>
                )}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-[#2976BA] text-white text-xl font-bold py-2 rounded-[90px] hover:opacity-90 sm:!my-10 lg:mt-1 lg:!mb-0 disabled:opacity-50"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}
