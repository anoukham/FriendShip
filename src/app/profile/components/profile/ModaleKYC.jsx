import { setCloseModaleKYC } from '@/store/slices/configSlice';
import { X } from 'lucide-react'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { useUploadeKYC } from '@/hooks/useUsereKYC';

const ModaleKYC = () => {
  const dispatch = useDispatch();
  const uploadKYC = useUploadeKYC();


  const [formData, setFormData] = useState({
    file: null,
    type: "id_card_front",
  });

  const handleSubmit = () => {
    if (!formData.file) {
      alert("Please select file");
      return;
    }

    const data = new FormData();
    data.append("file", formData.file);
    data.append("type", formData.type);

    uploadKYC.mutate(data, {
      onSuccess: () => {
        alert("Upload success");
        dispatch(setCloseModaleKYC());
      },
      onError: () => {
        alert("Upload failed");
      },
    });
  };


  return (
    <div className="absolute py-2 z-10 inset-0 items-center justify-center bg-black/40 flex">
      <div className="bg-white w-1/3 p-4 rounded-lg flex flex-col gap-4">
        
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold">eKYC</h1>
          <X
            className="cursor-pointer"
            onClick={() => dispatch(setCloseModaleKYC())}
          />
        </div>

        {/* TYPE */}
        <div className="flex flex-col gap-2">
          <span>Select Type</span>
          <select
            value={formData.type}
            onChange={(e) =>
              setFormData({ ...formData, type: e.target.value })
            }
            className="border rounded px-2 py-1 w-full"
          >
            <option value="id_card_front">id_card_front</option>
            <option value="passport">passport</option>
          </select>
        </div>

        {/* FILE */}
        <div className="flex flex-col gap-2">
          <span>File</span>
          <input
            type="file"
            onChange={(e) =>
              setFormData({ ...formData, file: e.target.files[0] })
            }
            className="border h-25 pl-2"
          />
        </div>

        {/* BUTTON */}
        <div className="flex justify-end">
          <button
            onClick={handleSubmit}
            disabled={uploadKYC.isPending}
            className="px-4 py-1 rounded-lg bg-green-500 cursor-pointer text-white"
          >
            {uploadKYC.isPending ? "Uploading..." : "Apply"}
          </button>
        </div>

      </div>
    </div>
  );
};

export default ModaleKYC;
