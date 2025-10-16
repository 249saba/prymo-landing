"use client";
import Image from "next/image";
import React, { useRef, useState } from "react";
import Select from "react-select";
import { ChevronDown, Play } from "lucide-react";
import { country } from "@/data/countryOptions";
import {toast,Toaster} from "react-hot-toast";
export const countryOptions = [
  {
    value: "au",
    label: renderLabel("au", "Australia", "+61"),
    code: "+61",
  },
  {
    value: "ae",
    label: renderLabel("ae", "United Arab Emirates", "+971"),
    code: "+971",
  },
  {
    value: "ar",
    label: renderLabel("ar", "Argentina", "+54"),
    code: "+54",
  },
  {
    value: "at",
    label: renderLabel("at", "Austria", "+43"),
    code: "+43",
  },
  {
    value: "bh",
    label: renderLabel("bh", "Bahrain", "+973"),
    code: "+973",
  },
  {
    value: "be",
    label: renderLabel("be", "Belgium", "+32"),
    code: "+32",
  },
  {
    value: "br",
    label: renderLabel("br", "Brazil", "+55"),
    code: "+55",
  },
  {
    value: "ca",
    label: renderLabel("ca", "Canada", "+1"),
    code: "+1",
  },
  {
    value: "cl",
    label: renderLabel("cl", "Chile", "+56"),
    code: "+56",
  },
  {
    value: "co",
    label: renderLabel("co", "Colombia", "+57"),
    code: "+57",
  },
  {
    value: "cr",
    label: renderLabel("cr", "Costa Rica", "+506"),
    code: "+506",
  },
  {
    value: "de",
    label: renderLabel("de", "Germany", "+49"),
    code: "+49",
  },
  {
    value: "do",
    label: renderLabel("do", "Dominican Republic", "+1"),
    code: "+1",
  },
  {
    value: "gt",
    label: renderLabel("gt", "Guatemala", "+502"),
    code: "+502",
  },
  {
    value: "in",
    label: renderLabel("in", "India", "+91"),
    code: "+91",
  },
  {
    value: "ie",
    label: renderLabel("ie", "Ireland", "+353"),
    code: "+353",
  },
  {
    value: "il",
    label: renderLabel("il", "Israel", "+972"),
    code: "+972",
  },
  {
    value: "it",
    label: renderLabel("it", "Italy", "+39"),
    code: "+39",
  },
  {
    value: "jm",
    label: renderLabel("jm", "Jamaica", "+1"),
    code: "+1",
  },
  {
    value: "jp",
    label: renderLabel("jp", "Japan", "+81"),
    code: "+81",
  },
  {
    value: "ke",
    label: renderLabel("ke", "Kenya", "+254"),
    code: "+254",
  },
  {
    value: "kw",
    label: renderLabel("kw", "Kuwait", "+965"),
    code: "+965",
  },
  {
    value: "lu",
    label: renderLabel("lu", "Luxembourg", "+352"),
    code: "+352",
  },
  {
    value: "mx",
    label: renderLabel("mx", "Mexico", "+52"),
    code: "+52",
  },
  {
    value: "nl",
    label: renderLabel("nl", "Netherlands", "+31"),
    code: "+31",
  },
  {
    value: "ng",
    label: renderLabel("ng", "Nigeria", "+234"),
    code: "+234",
  },
  {
    value: "no",
    label: renderLabel("no", "Norway", "+47"),
    code: "+47",
  },
  {
    value: "nz",
    label: renderLabel("nz", "New Zealand", "+64"),
    code: "+64",
  },
  {
    value: "om",
    label: renderLabel("om", "Oman", "+968"),
    code: "+968",
  },
  {
    value: "pa",
    label: renderLabel("pa", "Panama", "+507"),
    code: "+507",
  },
  {
    value: "pe",
    label: renderLabel("pe", "Peru", "+51"),
    code: "+51",
  },
  {
    value: "ph",
    label: renderLabel("ph", "Philippines", "+63"),
    code: "+63",
  },
  {
    value: "pl",
    label: renderLabel("pl", "Poland", "+48"),
    code: "+48",
  },
  {
    value: "pt",
    label: renderLabel("pt", "Portugal", "+351"),
    code: "+351",
  },
  {
    value: "py",
    label: renderLabel("py", "Paraguay", "+595"),
    code: "+595",
  },
  {
    value: "qa",
    label: renderLabel("qa", "Qatar", "+974"),
    code: "+974",
  },
  {
    value: "sa",
    label: renderLabel("sa", "Saudi Arabia", "+966"),
    code: "+966",
  },
  {
    value: "se",
    label: renderLabel("se", "Sweden", "+46"),
    code: "+46",
  },
  {
    value: "sg",
    label: renderLabel("sg", "Singapore", "+65"),
    code: "+65",
  },
  {
    value: "ch",
    label: renderLabel("ch", "Switzerland", "+41"),
    code: "+41",
  },
  {
    value: "za",
    label: renderLabel("za", "South Africa", "+27"),
    code: "+27",
  },
  {
    value: "kr",
    label: renderLabel("kr", "South Korea", "+82"),
    code: "+82",
  },
  {
    value: "es",
    label: renderLabel("es", "Spain", "+34"),
    code: "+34",
  },
  {
    value: "th",
    label: renderLabel("th", "Thailand", "+66"),
    code: "+66",
  },
  {
    value: "ug",
    label: renderLabel("ug", "Uganda", "+256"),
    code: "+256",
  },
  {
    value: "gb",
    label: renderLabel("gb", "United Kingdom", "+44"),
    code: "+44",
  },
  {
    value: "us",
    label: renderLabel("us", "United States", "+1"),
    code: "+1",
  },
  {
    value: "uy",
    label: renderLabel("uy", "Uruguay", "+598"),
    code: "+598",
  },
  {
    value: "ve",
    label: renderLabel("ve", "Venezuela", "+58"),
    code: "+58",
  },
];
const roleOptions = [
  // { value: "", label: "Select Role", isDisabled: true },
  { value: "Athlete", label: "Athlete" },
  { value: "Coach", label: "Coach" },
  { value: "Gym Owner", label: "Gym Owner" },
  { value: "Club Owner", label: "Club Owner" },
];
function renderLabel(code: string, country: string, dial: string) {
  return (
    <div className="flex items-center space-x-2 text-white text-sm">
      <img
        src={`https://flagcdn.com/24x18/${code}.png`}
        alt={country}
        className="w-5 h-[14px] object-cover rounded-sm"
      />
      <span>{country}</span>
      <span>{dial}</span>
    </div>
  );
}

const customStyles = {
  control: (base: any) => ({
    ...base,
    backgroundColor: "#383838",
    border: "none",
    borderRadius: "7px",
    // minWidth:"70px",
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
    backgroundColor: state.isFocused ? "#2a2a2a" : "#212121",
    color: "white",
    padding: "14px 16px",
    cursor: "pointer",
    borderBottom: "1px solid #2e2e2e",
  }),
};
const hearAboutOptions = [
  // { value: "", label: "How did you hear about prymo?", isDisabled: true },
  { value: "Facebook", label: "Facebook" },
  { value: "Instagram", label: "Instagram" },
  { value: "Linkedin", label: "Linkedin" },
  { value: "Google Search", label: "Google Search" },
  { value: "A Friend or teammate", label: "A Friend or teammate" },
  { value: "Other", label: "Other" },
];



const EarlyAccess = () => {
  const [open, setOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [checked, setChecked] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<any>(null);
  const [selectedPhoneCountry, setSelectedPhoneCountry] = useState<any>(countryOptions[0]);
  const [selectedRole, setSelectedRole] = useState<any>(null);
  const [selectedHearAbout, setSelectedHearAbout] = useState<any>(null);
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [clubGym, setClubGym] = useState<string>("");
  const [validationErrors, setValidationErrors] = useState({
    name:"",
    email: "",
    phone: "",
    country: "",
    role: "",
    hearAbout: "",
    clubGym: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePhoneChange = (e: { target: { value: string } }) => {
    const numericValue = e.target.value.replace(/\D/g, "");
    setPhone(numericValue);
    setValidationErrors(prev => ({...prev, phone: ""}));
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    setValidationErrors(prev => ({...prev, email: ""}));
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const handleClubGymChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setClubGym(e.target.value);
    setValidationErrors(prev => ({...prev, clubGym: ""}));
  };

  const validateForm = () => {
    const errors = {
      email: "",
      phone: "",
      country: "",
      role: "",
      hearAbout: "",
      clubGym: "",
      name:""
    };
    let isValid = true;

    if (!email) {
      errors.email = "Email is required";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Please enter a valid email address";
      isValid = false;
    }

    if (!phone) {
      errors.phone = "Phone number is required";
      isValid = false;
    } else if (phone.length < 6) {
      errors.phone = "Phone number is too short";
      isValid = false;
    }

    if (!selectedCountry) {
      errors.country = "Country is required";
      isValid = false;
    }

    if (!selectedRole) {
      errors.role = "Role is required";
      isValid = false;
    }

    if (!selectedHearAbout) {
      errors.hearAbout = "This field is required";
      isValid = false;
    }

    if (!clubGym) {
      errors.clubGym = "Club/Gym is required";
      isValid = false;
    }else if (clubGym.length < 3) {
      errors.clubGym = "Club/Gym must be at least 3 characters";
           isValid = false;
    }
  if (name.length>0 && name.length < 3) {
      errors.name = "Name must be at least 3 characters";
           isValid = false;
    }

    setValidationErrors(errors);
    return isValid;
  };

const handleSubmit = async () => {
  if (!validateForm()) {
    return;
  }

  setIsSubmitting(true);

  try {
    const response = await fetch("https://performance-app-production.up.railway.app/landing-page/early-access-form", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        contactNumber: `${selectedPhoneCountry?.code}${phone}`,
        country: selectedCountry?.value,
        role: selectedRole?.value,
        referralSource: selectedHearAbout?.value,
        name,
        club: clubGym,
      }),
    });

    if (!response.ok) {
      throw new Error("API call failed");
    }

    // Reset all form fields after successful submission
    setSelectedCountry(null);
    setSelectedPhoneCountry(countryOptions[0]); // Reset to default first country
    setSelectedRole(null);
    setSelectedHearAbout(null);
    setPhone("");
    setEmail("");
    setClubGym("");
    setName("");
    setChecked(false);
    
    // Show success message
    toast.success("Message sent successfully!");
    
  } catch (error) {
    setValidationErrors(prev => ({
      ...prev,
      form: "Failed to submit. Please try again."
    }));
    toast.error("Failed to submit. Please try again.");
  } finally {
    setIsSubmitting(false);
  }
};

  const handleVideoClick = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
  };

  // Custom styles with error state
  const getSelectStyles = (hasError: boolean) => ({
    control: (base: any) => ({
      ...base,
      backgroundColor: "#201f1f",
      border: hasError ? "1px solid #ef4444" : "none",
      borderRadius: "12px",
      padding: "12px",
      color: "white",
    }),
    menu: (base: any) => ({
      ...base,
      backgroundColor: "#2a2a2a",
      zIndex: 50,
    }),
    singleValue: (base: any) => ({
      ...base,
      color: "white",
    }),
    option: (base: any, state: { isFocused: any }) => ({
      ...base,
      backgroundColor: state.isFocused ? "#2a2a2a" : "#212121",
      color: "white",
      padding: "14px 16px",
      cursor: "pointer",
      borderBottom: "1px solid #2e2e2e",
    }),
    placeholder: (base: any) => ({
      ...base,
      color: "#FFFFFF80",
    }),
  });

  return (
    <div className="bg-black sm:pt-10 lg:pt-20">
            <Toaster position="top-center" />
      <div className="sm:p-4 lg flex relative items-center justify-center h-auto sm:max-h-[50vh] lg:max-h-[100vh]">
        <div className="relative">
          <video
            ref={videoRef}
            onClick={handleVideoClick}
            className="lg:h-[90vh] cursor-pointer"
            poster="/images/banner.png"
            onEnded={handleVideoEnded}
            controls={false}
          >
            <source src="/images/Prymo Sports.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {!isPlaying && (
            <div
              className="absolute inset-0 z-30 flex items-center justify-center cursor-pointer"
              onClick={handleVideoClick}
            >
              <Image
                src="/images/playBtn.svg"
                alt="Play"
                width={100}
                height={100}
                className="z-30 sm:w-[50px] sm:h-[50px] lg:w-[100px] lg:h-[100px]"
              />
            </div>
          )}
        </div>
      </div>

      <div className="grid sm:grid-cols-1 lg:grid-cols-2 sm:py-10 lg:py-24 sm:gap-14">
        <div className="flex flex-col justify-center sm:order-2 lg:order-1 sm:items-center lg:items-start sm:px-10 lg:pl-20 z-10">
          <Image
            alt="phones2"
            src="/images/phones2.png"
            width={500}
            height={550}
          />
        </div>
        <div className="flex flex-col sm:order-1 lg:order-2 sm:justify-center sm:items-center lg:justify-start lg:items-start sm:px-4 lg:pr-20 z-10">
          <div className="space-y-2">
            <div className="sm:text-[40px] lg:text-[45px] sm:text-center lg:text-left font-bold leading-[50px]">
              <p className="text-white">
                Track It. Own It. Elevate It{" "}
                <span className="text-[#135AAC]">Before Anyone Else</span>
              </p>
            </div>
            <p className="text-lg sm:text-center lg:text-left font-medium text-white pt-4">
              Get early access to Prymo Sports and be part of the first wave of
              athletes leveling up their training. Join now to unlock early
              launch updates, exclusive offers, and a head start on your
              journey.
            </p>
            <div className="space-y-4 pt-4">
              <div className="flex  gap-4 w-full">
                 <div className="w-full">
                     <input
                  type="text"
                  className="bg-[#212121] sm:text-[12px] lg:text-base w-full py-4 rounded-xl focus:outline-none text-[#FFFFFF] placeholder:!text-[#FFFFFF80] px-4"
                  placeholder="Name (optional)"
                  value={name}
                  onChange={handleNameChange}
                />
                   {validationErrors.name && (
                    <div className="text-red-500 text-sm mt-1">{validationErrors.name}</div>
                  )}
                 </div>
             
                <div className="w-full">
                  <input
                    type="text"
                    className={`bg-[#212121] sm:text-[12px] lg:text-base w-full py-4 rounded-xl focus:outline-none text-[#FFFFFF] placeholder:!text-[#FFFFFF80] px-4 ${
                      validationErrors.clubGym ? "border border-red-500" : ""
                    }`}
                    placeholder="Club/Gym (required)"
                    value={clubGym}
                    onChange={handleClubGymChange}
                  />
                  {validationErrors.clubGym && (
                    <div className="text-red-500 text-sm mt-1">{validationErrors.clubGym}</div>
                  )}
                </div>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4 sm:text-[12px] lg:text-base">
                  <div>
                    <Select
                      options={country}
                      value={selectedCountry}
                      onChange={(val: any) => {
                        setSelectedCountry(val);
                        setValidationErrors(prev => ({...prev, country: ""}));
                      }}
                      styles={getSelectStyles(!!validationErrors.country)}
                      isSearchable={false}
                      components={{ IndicatorSeparator: () => null }}
                      placeholder="Select Country"
                    />
                    {validationErrors.country && (
                      <div className="text-red-500 text-sm mt-1">{validationErrors.country}</div>
                    )}
                  </div>

                  <div className="sm:text-[12px] lg:text-base">
                    <Select
                      options={roleOptions}
                      value={selectedRole}
                      onChange={(val: any) => {
                        setSelectedRole(val);
                        setValidationErrors(prev => ({...prev, role: ""}));
                      }}
                      placeholder="Select Role"
                      isSearchable={false}
                      styles={getSelectStyles(!!validationErrors.role)}
                      components={{ IndicatorSeparator: () => null }}
                    />
                    {validationErrors.role && (
                      <div className="text-red-500 text-sm mt-1">{validationErrors.role}</div>
                    )}
                  </div>
                </div>
              </div>

              <div className="sm:text-[12px] lg:text-base">
                <Select
                  placeholder="How did you hear about prymo?"
                  options={hearAboutOptions}
                  value={selectedHearAbout}
                  onChange={(val: any) => {
                    setSelectedHearAbout(val);
                    setValidationErrors(prev => ({...prev, hearAbout: ""}));
                  }}
                  isSearchable={false}
                  styles={getSelectStyles(!!validationErrors.hearAbout)}
                  components={{ IndicatorSeparator: () => null }}
                />
                {validationErrors.hearAbout && (
                  <div className="text-red-500 text-sm mt-1">{validationErrors.hearAbout}</div>
                )}
              </div>

              <div>
                <input
                  type="text"
                  className={`bg-[#212121] sm:text-[12px] lg:text-base w-full py-4 rounded-xl focus:outline-none text-[#FFFFFF] placeholder:!text-[#FFFFFF80] px-4 ${
                    validationErrors.email ? "border border-red-500" : ""
                  }`}
                  placeholder="Email (required)"
                  value={email}
                  onChange={handleEmailChange}
                />
                {validationErrors.email && (
                  <div className="text-red-500 text-sm mt-1">{validationErrors.email}</div>
                )}
              </div>

              <div className={`flex items-center sm:text-[12px] lg:text-base rounded-[10px] text-[#FFFFFF] placeholder:opacity-[13%] bg-[#201f1f] sm:px-2 lg:px-2 py-3 w-full ${
                validationErrors.phone ? "border border-red-500" : ""
              }`}>
                <Select
                  options={countryOptions}
                  value={selectedPhoneCountry}
                  onChange={(val: any) => setSelectedPhoneCountry(val)}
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
                    className="flex-1 outline-none font-medium sm:text-[12px] lg:text-base bg-transparent text-[#FFFFFF] placeholder:text-[#FFFFFF80]"
                  />
                </div>
              </div>
              {validationErrors.phone && (
                <div className="text-red-500 text-sm">{validationErrors.phone}</div>
              )}
            </div>

            <div className="space-y-4 mt-8">
              <div className="flex items-center justify-center sm:gap-4 lg:gap-6 mt-4">
                <button
                  type="button"
                  onClick={() => setChecked(!checked)}
                  className={`sm:h-6 sm:w-10 lg:w-12 lg:h-8 rounded-md border-2 ${
                    checked
                      ? "bg-[#0056A5] border-[#0056A5]"
                      : "border-[#5E5E5E]"
                  } transition-colors duration-200`}
                >
                  {checked && (
                    <Image
                      src={"/images/Check.png"}
                      width={30}
                      height={30}
                      alt="check"
                    />
                  )}
                </button>

                <span className="text-white sm:text-[17px] lg:text-lg leading-6">
                  No spam. Just real updates, early access and exclusive Prymo
                  Sports perks. Tick to opt out.
                </span>
              </div>

              <button 
                className="sm:text-[20px] sm:!mt-10 lg:!mt-4 lg:text-[25px] bg-[#0056A5] text-white font-bold sm:py-3 lg:py-4 px-8 rounded-full text-center w-full"
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Join the Early Access List"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EarlyAccess;