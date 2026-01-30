import { X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { setCloseModalEditProfile } from "@/store/slices/configSlice";
import { useDispatch, useSelector } from "react-redux";
import { updateProfile } from "@/lib/actions/profileAction";
import { fetchProvince } from "@/lib/actions/addressAction";

const ModalEditProfile = () => {
  const dispatch = useDispatch();
  const { profile } = useSelector((state) => state);
  const { provinces } = useSelector((state) => state.address);

  const [firstName, setFirstName] = useState(profile.firstName || "");
  const [lastName, setLastName] = useState(profile.lastName || "");
  const [gender, setGender] = useState(profile.gender || "");
  const [nation, setNation] = useState(profile.phone.nationCode || "");
  const [phone, setPhone] = useState(profile.phone.phoneNumber || "");
  const [address, setAddress] = useState(profile.address || "");
  const [ward, setWard] = useState(profile.ward || "")
  const [districtName, setDistrictName] = useState(profile.districtName || "");
  const [cityName, setCityName] = useState(profile.cityName || "");
  const [provinceName, setProvinceName] = useState(profile.province || "");

  const handleEdit = async () => {
    const payload = {
      firstName,
      lastName,
      gender,
      phone: {
        // nationCode: nation,
        phoneNumber: phone,
      },
      address,
      ward,
      districtName,
      cityName,
      provinceName,
    };
    try {
      await dispatch(updateProfile(payload));
      dispatch(setCloseModalEditProfile());
    } catch (error) {
      alert("Fail");
    }
  };

  useEffect(() => {
    dispatch(fetchProvince());
  }, []);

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

  return (
    <div className="absolute z-10 inset-0 items-center justify-center bg-black/40 flex">
      <div className="bg-white w-1/2 p-4 rounded-lg flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold">Edit Profile</h1>
          <X
            className="cursor-pointer"
            onClick={() => {
              dispatch(setCloseModalEditProfile());
            }}
          />
        </div>
        <div className="flex flex-col gap-8">
          <div className="grid grid-cols-2 gap-8 px-4">
            <div className="flex flex-col gap-2">
              <span>firstName</span>
              <input
                name="firstName"
                value={firstName}
                onChange={(e) => {
                  setFirstName(e.target.value);
                }}
                className="border rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
                type="text"
                placeholder="firstName"
              />
            </div>
            <div className="flex flex-col gap-2">
              <span>lastName</span>
              <input
                onChange={(e) => {
                  setLastName(e.target.value);
                }}
                value={lastName}
                className="border rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
                type="text"
                placeholder="lastName"
              />
            </div>
            <div className="flex flex-col gap-2">
              <span>gender</span>
              <div className="flex gap-6">
                <label className="flex gap-2 items-center">
                  <input
                    type="radio"
                    name="gender"
                    value="MALE"
                    checked={gender === "MALE"}
                    onChange={(e) => setGender(e.target.value)}
                  />
                  <span>male</span>
                </label>

                <label className="flex gap-2 items-center">
                  <input
                    type="radio"
                    name="gender"
                    value="FEMALE"
                    checked={gender === "FEMALE"}
                    onChange={(e) => setGender(e.target.value)}
                  />
                  <span>female</span>
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span>phone</span>
              <div className="flex gap-2">
                {/* <input
                  value={nation}
                  onChange={(e) => {
                    setNation(e.target.value);
                  }}
                  className="border w-1/2 rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
                  type="text"
                  placeholder="phoneNumber"
                /> */}
                <input
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                  }}
                  className="border rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
                  type="text"
                  placeholder="phoneNumber"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <span>address</span>
              <input
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                }}
                className="border rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
                type="text"
                placeholder="address"
              />
            </div>
            <div className="flex flex-col gap-2">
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
            </div>
            <div className="flex flex-col gap-2">
              <span>cityName</span>
              <select
                value={cityName}
                onChange={(e) => setCityName(e.target.value)}
                className="border rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
              >
                <option value="">-- Select city --</option>

                {provinces?.map((item) => (
                  <option key={item.id} value={item.code}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <span>districtName</span>
              <select
                value={districtName}
                onChange={(e) => setDistrictName(e.target.value)}
                className="border rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
              >
                <option value="">-- Select district --</option>

                {provinces?.map((item) => (
                  <option key={item.id} value={item.code}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <span>province</span>
              <select
                value={provinceName}
                onChange={(e) => setProvinceName(e.target.value)}
                className="border rounded-sm border-slate-300 h-8 pl-2 bg-slate-100"
              >
                <option value="">-- Select province --</option>

                {provinces?.map((item) => (
                  <option key={item.id} value={item.code}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              onClick={() => {handleEdit()}}
              className="cursor-pointer bg-green-500 border border-green-600 py-1 px-4 rounded-sm"
            >
              save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalEditProfile;
