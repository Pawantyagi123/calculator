import { useContext, useEffect, useState } from "react";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCalculator,
  FaCheck,
  FaChevronDown,
  FaDatabase,
  FaDesktop,
  FaPlus,
  FaTimes,
} from "react-icons/fa";
import { IoAlertCircle } from "react-icons/io5";
import { Rocket, Wrench, RefreshCcw } from "lucide-react";
import { SiCoinmarketcap } from "react-icons/si";
import { MdOutlineRadioButtonUnchecked } from "react-icons/md";
import { Doughnut, Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { defaults } from "chart.js/auto";

ChartJS.register(ArcElement, Tooltip, Legend);

defaults.responsive = true;
defaults.plugins.title.display = true;
defaults.plugins.title.align = "start";
defaults.plugins.title.font.size = 20;
defaults.plugins.title.color = "black";

const StartupBudgetCalculator = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [estimatedBudget, setEstimatedBudget] = useState({});
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    build_types_input: "",
    project_type: "",
    service_type: [],
    frontend_pages: "",
    Frontend_stack: "",
    backend_modules: [],
    backend_Tech: "",
    Marketing_package: "",
    Time_Duration: "",
  });

  const dataArray = [
    { label: "Backend", value: 800, backgroundColor: "#3b82f6" },
    { label: "Frontend", value: 1200, backgroundColor: "#10b981" },
    { label: "Marketing", value: 1600, backgroundColor: "#f97316" },
  ];

  const chartData = {
    labels: dataArray.map((item) => item.label),
    datasets: [
      {
        label: "Estimate",
        data: dataArray.map((item) => item.value),
        backgroundColor: dataArray.map((item) => item.backgroundColor),
        borderWidth: 3,
        borderColor: "#fff",
        cutout: "70%", // Creates a sleek donut look
        hoverOffset: 10, // Adds a smooth hover effect
      },
    ],
  };

 const MultiSelect = ({
  value = [],        // now value is an array of strings (option.value)
  onChange,
  options,
  placeholder,
  className,
  id,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = (option) => {
    const isSelected = value.includes(option.value);
    if (isSelected) {
      onChange(value.filter((item) => item !== option.value)); // remove value
    } else {
      onChange([...value, option.value]); // add value
    }
  };

  const removeItem = (optionValue) => {
    onChange(value.filter((item) => item !== optionValue)); // remove value
  };

  return (
    <div className={`relative ${className}`}>
      <div
        className="w-full p-4 border-2 rounded-lg bg-white border-[#5b21b6] focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed] text-slate-700 font-medium outline-none transition flex flex-wrap items-center gap-2 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        {value.length === 0 ? (
          <span className="text-gray-500">{placeholder}</span>
        ) : (
          <>
            {value.map((val, index) => {
              const option = options.find((o) => o.value === val); // find label by value
              return (
                <span
                  key={index}
                  className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-sm flex items-center gap-1"
                >
                  {option?.label}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeItem(val);
                    }}
                    className="text-purple-600 hover:text-purple-800"
                  >
                    <FaTimes size={10} />
                  </button>
                </span>
              );
            })}
          </>
        )}
        {/* Arrow icon always at right */}
        <span className="ml-auto text-gray-400">▼</span>
      </div>

      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded shadow-lg max-h-32 overflow-y-auto">
          {options.map((option) => {
            const isSelected = value.includes(option.value);
            return (
              <div
                key={option.value}
                className={`px-4 py-2 cursor-pointer hover:bg-gray-100 flex items-center gap-2 ${
                  isSelected ? "bg-purple-50" : ""
                }`}
                onClick={() => handleToggle(option)}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  readOnly
                  className="text-purple-600"
                />
                <span className={isSelected ? "text-purple-800 font-medium" : ""}>
                  {option.label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};


  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#374151", // Dark gray text
          font: { size: 14, weight: "bold" },
          padding: 20,
        },
      },
      title: {
        display: true,
        text: "Expense Breakdown",
        color: "#1E3A8A",
        font: { size: 20, weight: "bold" },
      },
      tooltip: {
        callbacks: {
          label: (context) => `$${context.raw.toLocaleString()}`,
        },
        backgroundColor: "#111827",
        titleColor: "#fff",
        bodyColor: "#fff",
        cornerRadius: 8,
        padding: 10,
      },
    },
  };

  const totalEstimate = dataArray.reduce((sum, item) => sum + item.value, 0);

  const projectTypes = [
    { label: "Website", value: "website" },
    { label: "Android App", value: "mobile_android" },
    { label: "iOS App", value: "mobile_ios" },
    { label: "SaaS Platform", value: "saas" },
    { label: "Marketplace", value: "marketplace" },
    { label: "API", value: "api" },
    { label: "Other", value: "other" },
  ];

  const projectUpgrade = [
    {
      label: "New",
      value: "new",
      icon: <FaPlus size={48} />,
    },
    {
      label: "Enhance Existing",
      value: "upgrade",
      icon: <RefreshCcw size={48} />,
    },
    {
      label: "maintain existing",
      value: "maintain",
      icon: <Wrench size={48} />,
    },
  ];

  const serviceTypes = [
    { label: "Frontend", value: "frontend", icon: <FaDesktop size={48} /> },
    { label: "Backend", value: "backend", icon: <FaDatabase size={48} /> },
    {
      label: "Marketing",
      value: "marketing",
      icon: <SiCoinmarketcap size={48} />,
    },
  ];

  const tanstackFrontend = [
    { label: "Reactjs", value: "reactjs" },
    { label: "Nextjs", value: "nextjs" },
    { label: "Angular", value: "anglur" },
  ];

  const backendModuleOptions = [
    { label: "Authentication", value: "auth" },
    { label: "Payment Gateway", value: "payment" },
    { label: "Database Integration", value: "database" },
    { label: "File Uploads", value: "file_upload" },
    { label: "Notifications (Email/SMS)", value: "notifications" },
    { label: "API Integration", value: "api" },
    { label: "Logging & Monitoring", value: "logging" },
    { label: "Background Jobs / Queue", value: "jobs" },
  ];

  const backendTech = [
    { label: "Nodejs", value: "nodejs" },
    { label: "Python", value: "python" },
    { label: "Php", value: "php" },
  ];

  const steps = [
    {
      number: 1,
      title: "Project Details",
      subtitle: "Tell us about your project",
    },
    {
      number: 2,
      title: "Requirements",
      subtitle: "Additional features needed",
    },
    { number: 3, title: "Estimate", subtitle: "Your project cost range" },
    // { number: 4, title: "Installments", subtitle: "Choose payment plan" },
  ];

  const marketingPackage = [
    { label: "Basic", value: "basic" },
    { label: "Premium", value: "premium" },
    { label: "Advance", value: "advance" },
  ];

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    } else {
      // setShowLogin(true);
      setShowBookConsultaion(true);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleInputChange = (field, value, section = null) => {
    setFormData((prev) => {
      const newFormData = { ...prev };

      if (section) {
        newFormData[section] = {
          ...prev[section],
          [field]: value,
        };
      } else {
        newFormData[field] = value;
      }

      return newFormData;
    });
  };

  const handleSubmit = (e) => {
  e.preventDefault(); // prevent page reload
  console.log("Form Data Submitted:", formData);
  handleNext()
};


  const renderStep1 = () => (
    <div className="bg-gradient-to-br from-white to-[#e0f2fe] rounded-xl p-8 shadow-lg border border-slate-200">
      {/* Header */}
      <div className="flex items-center mb-6">
        <FaCalculator className="w-6 h-6 text-[#5b21b6] mr-3" />
        <h2 className="text-2xl font-bold text-[#1e1b4b]">
          Project Scope & Type
        </h2>
      </div>

      {/* Project Type Section */}
      <label className="block text-sm font-semibold text-[#4338ca] mb-2">
        Select your Project Type{" "}
        <span className="text-[#7c3aed] font-bold">New & Upgrade</span>
      </label>

      <div className="flex flex-wrap gap-4 mb-4">
        {projectUpgrade.map((type, index) => {
          const isSelected = formData.project_type === type.value;

          return (
            <div
              key={index}
              className="relative flex-1 min-w-[150px] transition duration-300 hover:scale-105"
            >
              <button
                type="button"
                onClick={() =>
                  handleInputChange(
                    "project_type",
                    formData.project_type === type.value ? "" : type.value
                  )
                }
                className={`w-full p-4 rounded-lg border-2 text-center font-medium shadow-sm transition ${
                  isSelected
                    ? "bg-[#5b21b6] text-white border-[#4c1d95]"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#7c3aed] hover:bg-[#f3e8ff]"
                }`}
              >
                <span
                  className={`flex justify-center mb-2 ${
                    isSelected ? "text-white" : "text-[#4c1d95]"
                  }
    `}
                >
                  {type.icon}
                </span>
                {type.label}
              </button>

              {isSelected ? (
                <FaCheck className="absolute top-2 right-2 text-green-600 bg-white rounded-full p-1 w-5 h-5 border border-green-500" />
              ) : (
                <MdOutlineRadioButtonUnchecked className="absolute top-2 right-2 text-black bg-white rounded-full p-1 w-5 h-5 border border-black" />
              )}
            </div>
          );
        })}
      </div>

      {errors.project_type && (
        <p className="text-sm text-red-600 flex items-center gap-1 mb-4">
          <IoAlertCircle className="h-5 w-5 text-red-500" />
          {errors.project_type}
        </p>
      )}

      {/* Service Type Dropdown */}
      <label
        className="block text-sm font-semibold text-[#4338ca]"
        htmlFor="buidtype"
      >
        What type of Service do you need?
      </label>
      <div className="relative mb-4">
        <select
          id="buidtype"
          value={formData.build_types_input}
          onChange={(e) =>
            handleInputChange("build_types_input", e.target.value)
          }
          className="w-full p-4 border-2 rounded-lg appearance-none bg-white border-[#5b21b6] focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed] text-slate-700 font-medium outline-none transition"
        >
          <option value="" className="text-slate-400">
            Select service
          </option>
          {projectTypes.map((type, index) => (
            <option key={index} value={type.value} className="text-slate-700">
              {type.label}
            </option>
          ))}
        </select>
        <FaChevronDown className="absolute right-4 top-4 w-5 h-5 text-slate-400 pointer-events-none" />
      </div>

      {errors.build_types_input && (
        <p className="text-sm text-red-500 flex items-center gap-1 mb-4">
          <IoAlertCircle className="h-5 w-5 text-red-500" />
          {errors.build_types_input}
        </p>
      )}

      {/* Navigation Button */}
      <div className="flex justify-end mt-6">
        <button
          onClick={handleNext}
          className="w-full sm:w-auto bg-[#393b7b] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#222456] flex items-center justify-center transition-all duration-200 shadow-md hover:shadow-lg"
        >
          Next <FaArrowRight className="w-4 h-4 ml-2" />
        </button>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="bg-gradient-to-br from-white to-[#e0f2fe] rounded-xl p-6 sm:p-8 shadow-lg border border-slate-200">
      {/* Header */}
      <div className="flex items-center mb-6">
        <FaCalculator className="w-6 h-6 text-[#471396] mr-3" />
        <h2 className="text-2xl font-bold text-[#1e1b4b]">
          Select services you need
        </h2>
      </div>

      {/* Service Type Selection */}
      <label className="block text-sm font-semibold text-[#4338ca] mb-3">
        Select Service Frontend & Backend or Multiple
      </label>
      <div className="flex flex-wrap gap-4 mb-4">
        {serviceTypes.map((type, index) => {
          const isSelected = formData.service_type.includes(type.value);
          return (
            <div
              key={index}
              className="relative flex-1 min-w-[150px] hover:scale-105 duration-500"
            >
              <button
                type="button"
                onClick={() => {
                  const updated = isSelected
                    ? formData.service_type.filter((val) => val !== type.value)
                    : [...formData.service_type, type.value];
                  setFormData((prev) => ({ ...prev, service_type: updated }));
                }}
                className={`w-full p-4 rounded-lg border-2 text-center font-medium transition relative 
                ${
                  isSelected
                    ? "bg-[#5b21b6] text-white border-[#4c1d95]"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#7c3aed] hover:bg-[#f3e8ff]"
                }`}
              >
                <span
                  className={`flex justify-center mb-2 ${
                    isSelected ? "text-white" : "text-[#4c1d95]"
                  }`}
                >
                  {type.icon}
                </span>
                {type.label}
              </button>
              {isSelected ? (
                <FaCheck className="absolute top-2 right-2 text-green-600 bg-white rounded-full p-1 w-5 h-5 border border-green-500" />
              ) : (
                <MdOutlineRadioButtonUnchecked className="absolute top-2 right-2 text-black bg-white rounded-full p-1 w-5 h-5 border border-black" />
              )}
            </div>
          );
        })}
      </div>

      {/* Dynamic Inputs Based on Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
        {/* Frontend New/Upgrade */}
        {formData.service_type.includes("frontend") &&
          (formData.project_type === "new" ||
            formData.project_type === "upgrade") && (
            <>
              <div>
                <label className="block mb-2 font-medium text-[#4338ca]">
                  How many pages you want
                </label>
                <input
                  type="number"
                  placeholder="Enter number of pages"
                  value={formData.frontend_pages || ""}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      frontend_pages: e.target.value,
                    }))
                  }
                  className="w-full p-4 border-2 rounded-lg bg-white border-[#5b21b6] focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed] text-slate-700 font-medium outline-none transition"
                  min={1}
                />
              </div>
              <div>
                <label className="block mb-2 font-medium text-[#4338ca]">
                  Select Frontend Technology
                </label>
                <select
                  value={formData.Frontend_stack}
                  onChange={(e) =>
                    handleInputChange("Frontend_stack", e.target.value)
                  }
                  className="w-full p-4 border-2 rounded-lg bg-white border-[#5b21b6] focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed] text-slate-700 font-medium outline-none transition"
                >
                  <option value="">Select Technology</option>
                  {tanstackFrontend.map((type, index) => (
                    <option key={index} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

        {/* Frontend Maintain */}
        {formData.project_type === "maintain" &&
          formData.service_type.includes("frontend") && (
            <div>
              <label className="block mb-2 font-medium text-[#4338ca]">
                Select Frontend Technology
              </label>
              <select
                value={formData.Frontend_stack}
                onChange={(e) =>
                  handleInputChange("Frontend_stack", e.target.value)
                }
                className="w-full p-4 border-2 rounded-lg bg-white border-[#5b21b6] focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed] text-slate-700 font-medium outline-none transition"
              >
                <option value="">Select Technology</option>
                {tanstackFrontend.map((type, index) => (
                  <option key={index} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          )}

        {/* Backend New/Upgrade */}
        {formData.service_type.includes("backend") &&
          (formData.project_type === "new" ||
            formData.project_type === "upgrade") && (
            <>
              <div>
                <label className="block mb-2 font-medium text-[#4338ca]">
                  Select List of modules
                </label>
                 <MultiSelect
        value={formData.backend_modules}
         onChange={(val) => handleInputChange("backend_modules", val)}
        options={backendModuleOptions}
        placeholder="Choose backend modules"
        className="w-full"
      />
              </div>
              <div>
                <label className="block mb-2 font-medium text-[#4338ca]">
                  Select Backend Tech
                </label>
                <select
                  value={formData.backend_Tech}
                  onChange={(e) =>
                    handleInputChange("backend_Tech", e.target.value)
                  }
                  className="w-full p-4 border-2 rounded-lg bg-white border-[#5b21b6] focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed] text-slate-700 font-medium outline-none transition"
                >
                  <option value="">-- Select Technology --</option>
                  {backendTech.map((type, index) => (
                    <option key={index} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

        {/* Backend Maintain */}
        {formData.project_type === "maintain" &&
          formData.service_type.includes("backend") && (
            <div>
              <label className="block mb-2 font-medium text-[#4338ca]">
                Select Backend Tech
              </label>
              <select
                value={formData.backend_Tech}
                onChange={(e) =>
                  handleInputChange("backend_Tech", e.target.value)
                }
                className="w-full p-4 border-2 rounded-lg bg-white border-[#5b21b6] focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed] text-slate-700 font-medium outline-none transition"
              >
                <option value="">-- Select Technology --</option>
                {backendTech.map((type, index) => (
                  <option key={index} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          )}

        {/* Marketing New */}
        {formData.project_type === "new" &&
          formData.service_type.includes("marketing") && (
            <>
              <div>
                <label className="block mb-2 font-medium text-[#4338ca]">
                  Select Marketing Package
                </label>
                <select
                  value={formData.Marketing_package}
                  onChange={(e) =>
                    handleInputChange("Marketing_package", e.target.value)
                  }
                  className="w-full p-4 border-2 rounded-lg bg-white border-[#5b21b6] focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed] text-slate-700 font-medium outline-none transition"
                >
                  <option value="">-- Select Marketing Package --</option>
                  {marketingPackage.map((type, index) => (
                    <option key={index} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block mb-2 font-medium text-[#4338ca]">
                  Select Marketing Time
                </label>
                <input
                  type="number"
                  value={formData.Time_Duration}
                  placeholder="Time period"
                  onChange={(e) =>
                    handleInputChange("Time_Duration", e.target.value)
                  }
                  className="w-full p-4 border-2 rounded-lg bg-white border-[#5b21b6] focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed] text-slate-700 font-medium outline-none transition"
                />
              </div>
            </>
          )}

        {/* Marketing Maintain */}
        {formData.project_type === "maintain" &&
          formData.service_type.includes("marketing") && (
            <div>
              <label className="block mb-2 font-medium text-[#4338ca]">
                Select Marketing Time
              </label>
              <input
                type="number"
                value={formData.Time_Duration}
                placeholder="Time period"
                onChange={(e) =>
                  handleInputChange("Time_Duration", e.target.value)
                }
                className="w-full p-4 border-2 rounded-lg bg-white border-[#5b21b6] focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed] text-slate-700 font-medium outline-none transition"
              />
            </div>
          )}
      </div>

      {/* Navigation */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 mt-10">
        <button
          onClick={handlePrevious}
          className="w-full sm:w-auto border-2 border-[#222456] text-[#222456] hover:text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#222456] flex items-center justify-center transition-all duration-200"
        >
          <FaArrowLeft className="w-4 h-4 mr-2" /> Prev
        </button>
        <button
          onClick={handleSubmit}
          className="w-full sm:w-auto bg-[#393b7b] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#222456] flex items-center justify-center transition-all duration-200 shadow-md hover:shadow-lg"
        >
          Next <FaArrowRight className="w-4 h-4 ml-2" />
        </button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="bg-gradient-to-br from-white via-blue-50 to-blue-100 rounded-2xl p-8 shadow-xl border border-gray-200">
      <div className="flex flex-col md:flex-row gap-10">
        {/* Left Section */}
        <div className="flex-1 p-6 bg-white rounded-xl shadow-lg border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800">
            Estimation Summary
          </h2>

          {/* Conditional Title */}
          <p className="mt-3 text-gray-500">
            {formData.project_type === "maintain"
              ? "Estimated Cost (per month)"
              : "Total Project Cost"}
          </p>

          {/* Conditional Cost */}
          <p className="text-4xl font-extrabold text-blue-600 mt-1">
            $
            {formData.project_type === "maintain"
              ? totalEstimate.toLocaleString() // Example: divide by 12 for monthly cost
              : totalEstimate.toLocaleString()}
          </p>

          {/* Doughnut Chart */}
          <div className="mt-6 w-full h-72 flex justify-center items-center">
            <Doughnut data={chartData} options={chartOptions} />
          </div>

          {/* Download Button */}
          <button className="w-full mt-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-3 rounded-xl shadow-md hover:from-blue-600 hover:to-indigo-700 transition duration-200">
            Download PDF
          </button>
          <p className="text-center text-gray-700 text-sm italic mt-3">
            This is not the final estimation; if you are interested, you can
            call us.
          </p>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 mt-10">
        <button
          onClick={handlePrevious}
          className="w-full sm:w-auto border-2 border-[#222456] text-[#222456] hover:text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#222456] flex items-center justify-center transition-all duration-200"
        >
          <FaArrowLeft className="w-4 h-4 mr-2" /> Prev
        </button>
        <button
          onClick={handleNext}
          className="w-full sm:w-auto bg-[#393b7b] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#222456] flex items-center justify-center transition-all duration-200 shadow-md hover:shadow-lg"
        >
          Interested <FaArrowRight className="w-4 h-4 ml-2" />
        </button>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="bg-gradient-to-br from-[#ffffff] to-[#e0f2fe] rounded-xl p-6 sm:p-8 shadow-lg border border-slate-200 text-center">
      {/* Section: Launch Timeline & Currency */}
      <div className="flex flex-col items-center gap-4">
        <p className="text-lg sm:text-xl font-semibold text-slate-800">
          Thank you! <span className="text-blue-600">for your interested,</span>{" "}
          you can contact us.
        </p>
        <button
          onClick={() => (window.location.href = "/")} // or use navigate("/home") if using react-router
          className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md transition-all duration-300"
        >
          Back to Home
        </button>
      </div>
    </div>
  );

  // const renderStep5 = () => {
  //   return (
  //     <div className="bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 rounded-xl p-6 sm:p-8 shadow-lg border border-slate-200">
  //       {/* Header */}
  //       <div className="text-center mb-8">
  //         <div className="flex items-center justify-center gap-2 mb-2">
  //           <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
  //             <span className="text-purple-600 text-lg">📊</span>
  //           </div>
  //           <h2 className="text-2xl font-bold text-gray-800">
  //             Your Project Estimate
  //           </h2>
  //         </div>
  //       </div>

  //       {/* Main Content Container */}
  //       <div className="max-w-4xl mx-auto">
  //         {/* Estimate Card */}
  //         <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-200 mb-8">
  //           <div className="text-center">
  //             <h3 className="text-xl font-semibold text-purple-600 mb-4">
  //               Your Estimated Project Range
  //             </h3>
  //             <div className="text-4xl font-bold text-gray-800 mb-4">
  //               ₹{estimatedBudget?.total_initial_project_cost_low_end} - ₹
  //               {estimatedBudget?.total_initial_project_cost_high_end}
  //             </div>
  //             <p className="text-gray-600 text-lg">
  //               Based on your requirements, this is the estimated cost range for
  //               your project.
  //             </p>
  //           </div>
  //         </div>

  //         {/* Action Buttons */}
  //         <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
  //           <button
  //             onClick={handlePrevious}
  //             className="w-full sm:w-auto border-2 border-purple-600 text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 flex items-center justify-center transition-all duration-200"
  //           >
  //             <FaArrowLeft className="w-4 h-4 mr-2" />
  //             Previous
  //           </button>

  //           <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
  //             <button className="w-full sm:w-auto border-2 border-red-400 text-red-500 px-8 py-3 rounded-lg font-semibold hover:bg-red-50 flex items-center justify-center transition-all duration-200">
  //               Not Interested
  //             </button>
  //             <button className="w-full sm:w-auto bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 flex items-center justify-center transition-all duration-200 shadow-md hover:shadow-lg">
  //               <span className="mr-2">$</span>
  //               Interested
  //             </button>
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // };
  return (
    <div
      id="emiCalculator"
      className="min-h-screen bg-gradient-to-br from-[#f8f9ff] via-[#f1f0ff] to-[#e4e1ff] p-4"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">
            Plan Your Startup <span className="text-purple-600">Budget</span>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto font-medium">
            Get an instant estimate for your project and explore our flexible
            Pocket-Friendly Installments options that fit your project_type.
          </p>
        </div>

        {/* Mobile-First Responsive Stepper */}
        <div className="mb-12">
          <div className="flex justify-center items-center">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className="flex flex-col items-center">
                  {/* Step Circle - Responsive sizing */}
                  <div
                    className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center
              font-bold text-xs sm:text-sm transition-all duration-500 shadow-lg ${
                currentStep >= step.number
                  ? "bg-[#471396] text-white shadow-purple-200"
                  : "bg-white text-slate-600 border-2 border-slate-200"
              }`}
                  >
                    {currentStep > step.number ? "✓" : step.number}
                  </div>

                  {/* Step Labels - Hidden on very small screens, responsive text */}
                  <div className="text-center mt-2 sm:mt-3 hidden xs:block">
                    <div
                      className={`text-xs sm:text-sm font-semibold transition-colors duration-300 ${
                        currentStep >= step.number
                          ? "text-purple-600"
                          : "text-slate-500"
                      }`}
                    >
                      {step.title}
                    </div>
                    <div className="text-xs text-slate-400 font-medium hidden sm:block">
                      {step.subtitle}
                    </div>
                  </div>
                </div>

                {/* Progress Line - Responsive width */}
                {index < steps.length - 1 && (
                  <div className="relative w-12 sm:w-20 md:w-32 h-1.5 sm:h-2 mx-2 sm:mx-4 md:mx-6 bg-slate-200 rounded-full overflow-hidden shadow-inner">
                    <div
                      className={`absolute top-0 left-0 h-full bg-[#471396] transition-all
              duration-700 ease-in-out rounded-full ${
                currentStep > step.number ? "w-full" : "w-0"
              }`}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Labels - Show below stepper on small screens */}
        </div>
        {/* Step Content */}
        <div className="max-w-4xl  mx-auto">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
          {currentStep === 4 && renderStep4()}
          {/* {currentStep === 5 && renderStep5()} */}
        </div>
      </div>
    </div>
  );
};

export default StartupBudgetCalculator;
