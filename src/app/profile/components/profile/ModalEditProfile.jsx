import { X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { setCloseModalEditProfile } from "@/store/slices/configSlice";
import { useDispatch, useSelector } from "react-redux";
import { updateProfile } from "@/lib/actions/profileAction";
import { fetchProvince } from "@/lib/actions/addressAction";
import { useUpdateProfile, useUserProfile } from "@/hooks/useUserProfile";

const ModalEditProfile = () => {
  const dispatch = useDispatch();
  const { profile } = useSelector((state) => state);
  const { provinces } = useSelector((state) => state.address);

  const {
    data: userData,
    isLoading: userLoading,
    error: userError,
  } = useUserProfile();

  const updateProfile = useUpdateProfile();

  // const [firstName, setFirstName] = useState(profile?.firstName || "");
  // const [lastName, setLastName] = useState(profile?.lastName || "");
  // const [gender, setGender] = useState(profile?.gender || "");
  // // const [nation, setNation] = useState(profile.phone.nationCode || "");
  // const [phone, setPhone] = useState(profile?.phone.phoneNumber || "");
  // const [address, setAddress] = useState(profile?.address || "");
  // const [districtCode, setDistrictCode] = useState(profile?.districtCode || "");
  // const [cityCode, setCityCode] = useState(profile?.cityCode || "");
  // const [provinceCode, setProvinceCode] = useState(profile?.provinceCode || "");

  const [originalData, setOriginalData] = useState(null);
  const [isDirty, setIsDirty] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: {
      nationCode: "+856",
      phoneNumber: "",
    },
    birthday: "",
    gender: "",
    address: "",
    skills: [],
    educationLevel: "",
    experienceYears: 0,
  });
  const [customSkill, setCustomSkill] = useState("");

  useEffect(() => {
    if (userData?.data) {
      const data = {
        firstName: userData?.data?.firstName || "",
        lastName: userData?.data?.lastName || "",
        phone: {
          nationCode: userData?.data?.phone?.nationCode || "+856",
          phoneNumber: userData?.data?.phone?.phoneNumber || "",
        },

        birthday: userData?.data?.birthday || "",
        gender: userData?.data?.gender || "",
        address: userData?.data?.address || "",
        skills: userData?.data?.skills || [],
        educationLevel: userData?.data?.educationLevel || "",
        experienceYears: userData?.data?.experienceYears || 0,
      };

      setFormData(data);
      setOriginalData(data);
      setIsDirty(false);
    }
  }, [userData]);

  if (userLoading) {
    return <div>Loading...</div>;
  }

  if (userError) {
    return <div>Error loading CV</div>;
  }

  if (!userData?.data) {
    return null;
  }

  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  };

  const checkDirty = (newData) => {
    setIsDirty(JSON.stringify(newData) !== JSON.stringify(originalData));
  };

  const skills = [
    { id: 1, name: "User Interface Design" },
    { id: 2, name: "Figma" },
    { id: 3, name: "CSS Tailwind" },
    { id: 4, name: "Photoshop" },
    { id: 5, name: "Linux" },
    { id: 6, name: "HTML" },
    { id: 7, name: "JavaScript" },
    { id: 8, name: "React" },
    { id: 9, name: "Node.js" },
    { id: 10, name: "Python" },
  ];

  const updateSkills = (name) => {
    setFormData((prev) => {
      if (prev.skills.includes(name)) return prev;
      return { ...prev, skills: [...prev.skills, name] };
    });
  };

  const removeSkill = (name) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== name),
    }));
  };

  const handleConfirm = () => {
    updateProfile.mutate(
      {
        data: formData,
      },
      {
        onSuccess: () => {
          alert("success");
          setOriginalData(formData);
          setIsDirty(false);
          dispatch(setCloseModalEditProfile());
        },

        onError: (err) => {
          console.log("❌ BACKEND ERROR:", err.response.data);
          alert("fail");
        },
      },
    );
  };

  // const handleEdit = async () => {
  //   const payload = {
  //     firstName,
  //     lastName,
  //     gender,
  //     phone: {
  //       nationCode: nation,
  //       phoneNumber: phone,
  //     },
  //     address,
  //     districtCode,
  //     cityCode,
  //     provinceCode,
  //   };
  //   try {
  //     await dispatch(updateProfile(payload));
  //     dispatch(setCloseModalEditProfile());
  //   } catch (error) {
  //     alert("Fail");
  //   }
  // };

  // useEffect(() => {
  //   dispatch(fetchProvince());
  // }, []);

  //   const [form, setForm] = useState({
  //     firstName: "",
  //     lastName: "",
  //     gender: "",
  //     phone: "",
  //     address: "",
  //     districtName: "",
  //     cityName: "",
  //     provinceName: "",
  //   });

  //   useEffect(() => {
  //     if (profile) {
  //       setForm({
  //         firstName: profile.firstName || "",
  //         lastName: profile.lastName || "",
  //         gender: profile.gender || "",
  //         phone: profile.phone || "",
  //         address: profile.address || "",
  //         districtName: profile.districtName || "",
  //         cityName: profile.cityName || "",
  //         provinceName: profile.provinceName || "",
  //       });
  //     }
  //   }, [profile]);

  // console.log('profile123', originalData)
  // console.log('profile123', formData)

  return (
    <div className="absolute z-10 inset-0 items-center py-4 justify-center bg-black/40 flex">
      <div className="bg-white w-2/3 h-full p-4 rounded-lg flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold">Edit Profile</h1>
          <X
            className="cursor-pointer"
            onClick={() => {
              dispatch(setCloseModalEditProfile());
            }}
          />
        </div>
        <div className="flex flex-col flex-1 gap-8 overflow-y-auto">
          <div className="grid grid-cols-2 gap-8 px-4 ">
            <div className="flex flex-col gap-2">
              <span>firstName</span>
              <input
                name="firstName"
                value={formData.firstName}
                onChange={(e) => {
                  const newData = { ...formData, firstName: e.target.value };
                  setFormData(newData);
                  checkDirty(newData);
                }}
                className="border rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
                type="text"
                placeholder="firstName"
              />
            </div>
            <div className="flex flex-col gap-2">
              <span>lastName</span>
              <input
                value={formData.lastName}
                onChange={(e) => {
                  const newData = { ...formData, lastName: e.target.value };
                  setFormData(newData);
                  checkDirty(newData);
                }}
                className="border rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
                type="text"
                placeholder="lastName"
              />
            </div>

            <div className="flex flex-col gap-2">
              <span>birthday</span>
              <div className="flex gap-2">
                <input
                  value={formData.birthday}
                  onChange={(e) => {
                    const newData = {
                      ...formData,
                      birthday: e.target.value,
                    };
                    setFormData(newData);
                    checkDirty(newData);
                  }}
                  className="border w-full rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
                  type="date"
                  placeholder="dateOfBirth"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span>gender</span>
              <div className="flex gap-6">
                <label className="flex gap-2 items-center">
                  <input
                    type="radio"
                    name="gender"
                    value="MALE"
                    checked={formData.gender === "MALE"}
                    // onChange={(e) => setGender(e.target.value)}
                    onChange={(e) => {
                      const newData = { ...formData, gender: e.target.value };
                      setFormData(newData);
                      checkDirty(newData);
                    }}
                  />

                  <span>male</span>
                </label>

                <label className="flex gap-2 items-center">
                  <input
                    type="radio"
                    name="gender"
                    value="FEMALE"
                    checked={formData.gender === "FEMALE"}
                    onChange={(e) => {
                      const newData = { ...formData, gender: e.target.value };
                      setFormData(newData);
                      checkDirty(newData);
                    }}
                    // onChange={(e) => setGender(e.target.value)}
                  />
                  <span>female</span>
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span>phone</span>
              <div className="flex gap-2">
                <input
                  value={formData.phone.nationCode}
                  onChange={(e) => {
                    const newData = {
                      ...formData,
                      phone: {
                        ...formData.phone,
                        nationCode: e.target.value,
                      },
                    };
                    setFormData(newData);
                    checkDirty(newData);
                  }}
                  className="border w-1/3 rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
                  type="text"
                  placeholder="phoneNumber"
                />

                <input
                  value={formData.phone.phoneNumber}
                  onChange={(e) => {
                    const newData = {
                      phone: {
                        ...formData.phone,
                        phoneNumber: e.target.value,
                      },
                    };
                    setFormData(newData);
                    checkDirty(newData);
                  }}
                  className="border w-2/3 rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
                  type="text"
                  placeholder="phoneNumber"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <span>address</span>
              <input
                value={formData.address}
                onChange={(e) => {
                  const newData = { ...formData, address: e.target.value };
                  setFormData(newData);
                  checkDirty(newData);
                }}
                className="border rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
                type="text"
                placeholder="address"
              />
            </div>

            <div className="flex flex-col gap-2">
              <span>educationLevel</span>
              <div className="flex gap-2 items-center">
                <select
                  value={formData.educationLevel || "high_school"}
                  onChange={(e) => {
                    const value = e.target.value;

                    setFormData((prev) => ({
                      ...prev,
                      educationLevel: value,
                    }));
                  }}
                  className="border rounded px-2 py-1 w-full"
                >
                  <option value="high_school">high_school</option>
                  <option value="bachelor">bachelor</option>
                  <option value="master">master</option>
                  <option value="phd">phd</option>
                </select>
              </div>
              {/* <div className="flex gap-2">
                <input
                  value={formData.educationLevel}
                  onChange={(e) => {
                    const newData = {
                      ...formData,
                      educationLevel: e.target.value,
                    };
                    setFormData(newData);
                    checkDirty(newData);
                  }}
                  className="border w-full rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
                  type="text"
                  placeholder="educationLevel"
                />
              </div> */}
            </div>

            <div className="flex flex-col gap-2">
              <span>experienceYears</span>
              <div className="flex gap-2">
                <input
                  value={formData.experienceYears}
                  onChange={(e) => {
                    const newData = {
                      ...formData,
                      experienceYears: e.target.value,
                    };
                    setFormData(newData);
                    checkDirty(newData);
                  }}
                  className="border w-full rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
                  type="number"
                  placeholder="experienceYears"
                />
              </div>
            </div>

            {/* <div className="flex flex-col gap-2">
              <span>ward</span>
              <input
                value={ward}
                onChange={(e) => {
                  setWard(e.target.value);
                }}
                className="border rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
                type="text"
                placeholder="ward"
              />
            </div> */}
            {/* <div className="flex flex-col gap-2">
              <span>cityName</span>
              <select
                value={cityCode}
                onChange={(e) => setCityCode(e.target.value)}
                className="border rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
              >
                <option value="">-- Select city --</option>

                {provinces?.map((item) => (
                  <option key={item.id} value={item.code}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div> */}
            {/* <div className="flex flex-col gap-2">
              <span>districtName</span>
              <select
                value={districtCode}
                onChange={(e) => setDistrictCode(e.target.value)}
                className="border rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
              >
                <option value="">-- Select district --</option>

                {provinces?.map((item) => (
                  <option key={item.id} value={item.code}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div> */}
            {/* <div className="flex flex-col gap-2">
              <span>province</span>
              <select
                value={provinceCode}
                onChange={(e) => setProvinceCode(e.target.value)}
                className="border rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
              >
                <option value="">-- Select province --</option>

                {provinces?.map((item) => (
                  <option key={item.id} value={item.code}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div> */}
          </div>

          <div className="px-4">
            <div className="flex gap-8 items-end">
              <div className="flex flex-col flex-2/5 gap-2 ">
                <span>select skills</span>
                <select
                  className="border rounded px-2 py-1 h-8 w-full"
                  value=""
                  onChange={(e) => {
                    const value = e.target.value;
                    if (!value) return;

                    updateSkills(value);
                  }}
                >
                  <option value="">-- select skill --</option>

                  {skills.map((item) => (
                    <option
                      key={item.id}
                      value={item.name}
                      disabled={formData.skills.includes(item.name)}
                    >
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="">or</div>

              <div className="flex flex-col flex-3/5 gap-2">
                <span>type skills</span>
                <div className="flex gap-4">
                  <div className="flex gap-2 w-full">
                    <input
                      value={customSkill}
                      onChange={(e) => setCustomSkill(e.target.value)}
                      className="border w-full rounded-sm h-8 px-2 bg-slate-100"
                      placeholder="Type new skill"
                    />
                  </div>
                  <button
                    onClick={() => {
                      if (!customSkill.trim()) return;
                      updateSkills(customSkill.trim());
                      setCustomSkill("");
                    }}
                    className="bg-green-400 px-3 rounded"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>

            <div className="py-4 text-slate-300">
              <hr />
            </div>

            <div>
              <span>selected skills</span>
              <div className="flex flex-wrap gap-2 mt-3">
                {formData.skills.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-4 bg-slate-200 px-2 py-1 rounded"
                  >
                    <span>{skill}</span>
                    <button
                      onClick={() => removeSkill(skill)}
                      className="text-red-500 cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <button
            onClick={handleConfirm}
            disabled={!isDirty}
            className={`px-4 py-1 rounded-lg
            ${isDirty ? "bg-green-300 cursor-pointer" : "bg-gray-300 cursor-not-allowed"}
          `}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalEditProfile;
