"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import React, { useState } from "react";
const Select = dynamic(() => import('react-select'), {
  ssr: false,
  loading: () => <div className="w-full h-[40px] bg-[#383838] rounded-lg" />
});
import {toast,Toaster} from "react-hot-toast";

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
    // minWidth: "70px",
    boxShadow: "none",
    minHeight: "unset",
    marginRight: "2px",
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
    cursor: "pointer",
    borderBottom: "1px solid #2e2e2e",
  }),
};

interface FormData {
  name: string;
  email: string;
  contact: string;
  subject: string;
  message: string;
}

const ContactUs = () => {
  const [selectedCountry, setSelectedCountry] = useState(
    countryOptions.find((c) => c.code === "+61")
  );
  const [phone, setPhone] = useState<string>("");
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    contact: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePhoneChange = (e: { target: { value: string } }) => {
    const numericValue = e.target.value.replace(/\D/g, "");
    setPhone(numericValue);
    setFormData({ ...formData, contact: `${selectedCountry?.code}${numericValue}` });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

const validateForm = (): boolean => {
  if (!formData.name.trim()) {
    toast.error("Please enter your full name");
    return false;
  }
  if (formData.name.trim().length < 3) {
    toast.error("Name must be at least 3 characters long");
    return false;
  }

  if (!formData.email.trim()) {
    toast.error("Please enter your email");
    return false;
  }
  if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
    toast.error("Please enter a valid email address");
    return false;
  }

  if (!phone.trim()) {
    toast.error("Please enter your contact number");
    return false;
  }
  if (phone.trim().length < 7) {
    toast.error("Contact number must be at least 7 digits");
    return false;
  }

  if (!formData.subject.trim()) {
    toast.error("Please enter a subject");
    return false;
  }

  if (!formData.message.trim()) {
    toast.error("Please write your message");
    return false;
  }
   if (formData.subject.trim().length < 3) {
    toast.error("subject must be at least 3 characters long");
    return false;
  }
  if (formData.message.trim().length < 10) {
    toast.error("Message must be at least 10 characters");
    return false;
  }

  return true;
};


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('https://performance-app-production.up.railway.app/customer-support', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: formData.subject,
          contact: formData.contact,
        }),
      });

      if (response.ok) {
        toast.success("Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          contact: "",
          subject: "",
          message: "",
        });
        setPhone("");
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      toast.error("Failed to send message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-black">
      <Toaster position="top-center" />
      <div className="lg:bg-[url('/images/contactus.svg')] sm:bg-[url('/images/contact_mobile_bg.png')] bg-no-repeat bg-cover bg-center relative h-[400px] flex flex-col justify-center items-center text-center">
        <div className="absolute inset-0 bg-[#1C1C1C]/70" />
        <h4 className="sm:text-[40px] lg:text-[60px] font-bold text-white z-30">
          Contact Us
        </h4>
      </div>
      <div className="text-white flex sm:flex-col items-center justify-center lg:flex-row pb-[25%] sm:pt-16 lg:pt-0 sm:px-4 lg:px-20 gap-8">
        <div className="sm:w-full lg:w-1/2 flex flex-col sm:items-center lg:items-start justify-between space-y-7">
          <div>
            <p className="text-xl text-[#2FA8FF] font-bold w-full sm:justify-center lg:justify-start mb-1 flex items-center gap-2">
              <Image
                alt="phones2"
                src="/images/contactUsIcon.png"
                width={15}
                height={15}
              />{" "}
              Contact Us
            </p>
            <h2 className="sm:text-[40px] lg:text-5xl font-bold">
              Get In Touch
            </h2>
            <div className="flex gap-5 items-center flex-row sm:mt-3 lg:mt-8">
              <Image
                alt="phones2"
                src="/images/email.png"
                width={40}
                height={40}
                className="sm:w-14 sm:h-auto lg:w-[40px] lg:h-auto "
              />
              <div className="flex flex-col gap-[1px]">
                <p className="text-xl text-[#FFFFFF] font-bold">
                  Email Address
                </p>
                <p className="text-[#FAFAFA] text-base font-medium mt-1">
                  Sales@prymosports.com
                </p>
              </div>
            </div>
          </div>
          <div className="h-[1px] bg-[#FFFFFF] sm:hidden lg:block w-2/3 mt-10 opacity-[10%]" />
          <div className="flex lg:flex-col w-full sm:flex-row sm:items-center lg:items-start lg:gap-1 sm:gap-4 sm:justify-between lg:justify-start">
            <p className="sm:text-xl lg:text-2xl font-bold mb-2">Follow Us</p>
            <div className="flex sm:gap-2 lg:gap-4 lg:mt-0">
              <a
                href="#"
                className="bg-[#2976BA] p-2 w-10 h-10 flex items-center justify-center rounded-full hover:opacity-90"
                aria-label="Facebook"
              >
                <Image
                  alt="phones2"
                  src="/images/Facebook.png"
                  width={10}
                  height={10}
                />
              </a>
              <a
                href="#"
                style={{ backgroundColor: "rgba(244, 244, 244, 0.12)" }}
                className="p-2 w-10 h-10 flex items-center justify-center rounded-full"
                aria-label="Facebook"
              >
                <Image
                  alt="phones2"
                  src="/images/insta.png"
                  width={20}
                  height={20}
                />
              </a>
              <a
                href="#"
                style={{ backgroundColor: "rgba(244, 244, 244, 0.12)" }}
                className="p-2 w-10 h-10 flex items-center justify-center rounded-full"
                aria-label="Facebook"
              >
                <Image
                  alt="phones2"
                  src="/images/linkedin.png"
                  width={16}
                  height={16}
                />
              </a>
            </div>
          </div>
        </div>
        <div className="sm:w-full lg:w-1/2 space-y-6 sm:mt-0 lg:mt-20">
          <div>
            <div className="sm:text-[20px] lg:mt-10 lg:Ltext-[32px] sm:text-[#2976BA] lg:text-[#2FA8FF] font-bold flex pb-1">
              Send A Message{" "}
              <div className="h-[1px] bg-[#FFFFFF] pl-3 sm:flex lg:hidden w-[55%] opacity-[10%] items-end justify-end mt-3" />
            </div>
            <div className="h-[1px] sm:bg-[#2976BA] lg:bg-[#2FA8FF] w-1/4 mt-2 mb-8" />
          </div>
          <form className="lg:space-y-4 sm:space-y-2" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 sm:gap-2 lg:gap-4 text-sm">
              <div
                className="flex items-center justify-between sm:h-[40px] sm:p-2 lg:p-4 sm:rounded-[10px] lg:rounded-none"
                style={{ backgroundColor: "rgba(255, 255, 255,0.13)" }}
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="bg-transparent sm:text-xs lg:text-base font-medium w-full text-[#FFFFFF] placeholder:opacity-[50%] outline-none autofill:bg-transparent"
                />
                <Image
                  src={"/images/name.png"}
                  alt="phones2"
                  height={14}
                  width={14}
                  className="text-white/60 mr-2"
                />
              </div>
              <div
                className="flex items-center justify-between sm:h-[40px] sm:p-2 lg:p-4 sm:rounded-[10px] lg:rounded-none"
                style={{ backgroundColor: "rgba(255, 255, 255,0.13)" }}
              >
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="bg-transparent w-full sm:text-xs lg:text-base font-medium text-[#FFFFFF] placeholder:opacity-[50%] outline-none"
                />
                <Image
                  src={"/images/contactemail.png"}
                  alt="phones2"
                  height={14}
                  width={14}
                  className="text-white/60 mr-2"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:gap-2 lg:gap-4">
              <div className="flex items-center text-[#FFFFFF] placeholder:opacity-[50%] bg-[#201f1f] sm:h-[40px] sm:p-2 lg:p-2 sm:rounded-[10px] lg:rounded-none py-2 w-full">
                <Select
                 id="contact"
                  options={countryOptions}
                  value={selectedCountry}
                  onChange={(val: any) => {
                    setSelectedCountry(val);
                    setFormData({ ...formData, contact: `${val.code}${phone}` });
                  }}
                  styles={customStyles}
                  components={{ IndicatorSeparator: () => null }}
                  isSearchable={false}
                />
                <div className="relative flex-1">
                  <input
                    id="phone"
                    name="contact"
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={phone}
                    onChange={handlePhoneChange}
                    placeholder="Contact Number"
                    className="flex-1 outline-none sm:text-xs lg:text-base relative w-[80%] font-medium bg-transparent text-[#FFFFFF] placeholder:opacity-[50%]"
                  />
                  <Image
                    src={"/images/contactphone.png"}
                    alt="phones2"
                    height={14}
                    width={14}
                    className="absolute sm:right-2 lg:right-5 top-1/2 transform -translate-y-1/2 text-white/50"
                  />
                </div>
              </div>
              <div
                className="flex items-center justify-between sm:h-[40px] sm:p-2 lg:p-4 sm:rounded-[10px] lg:rounded-none"
                style={{ backgroundColor: "rgba(255, 255, 255,0.13)" }}
              >
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="bg-transparent sm:text-xs lg:text-base w-full text-[#FFFFFF] placeholder:opacity-[50%] outline-none"
                />
                <Image
                  src={"/images/subject.png"}
                  alt="phones2"
                  height={14}
                  width={14}
                  className="text-white/60 mr-2"
                />
              </div>
            </div>

            <div className="flex items-start bg-[#1A1A1A] sm:h-[40px] sm:p-2 lg:p-4 sm:rounded-[10px] lg:rounded-none rounded min-h-[120px]">
              <textarea
                name="message"
                placeholder="Write a message"
                value={formData.message}
                onChange={handleInputChange}
                className="bg-transparent w-full sm:text-xs lg:text-base text-[#FFFFFF] placeholder:opacity-[50%] outline-none resize-none"
              />
              <Image
                src={"/images/message.png"}
                alt="phones2"
                height={14}
                width={14}
                className="text-white/60 mr-2"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#2976BA] sm:!mt-5 lg:mt-0 font-bold lg:sm:text-base text-xl sm:w-full lg:w-[180px] flex items-center justify-center text-white px-8 sm:h-12 lg:h-14 rounded-full hover:opacity-90 disabled:opacity-70"
            >
              {isSubmitting ? "Sending..." : "Submit"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;