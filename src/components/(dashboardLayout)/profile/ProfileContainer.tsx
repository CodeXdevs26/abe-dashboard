"use client";
import { Tabs, Upload, message } from "antd";
import Image from "@/components/shared/SafeImage";
import userImg from "@/assets/image/userImage.png";
import EditProfileForm from "./EditProfileForm";
import ChangePasswordForm from "./ChangePasswordForm";
import { Camera } from "lucide-react";
import {
  useGetProfileQuery,
  useUpdateProfileMutation,
} from "@/redux/api/profileApi";
import Spinner from "@/components/spinner/spinner";
import ErrorMessage from "@/components/errorMessage/errorMessage";

const ProfileContainer = () => {
  const { data, isLoading, isError } = useGetProfileQuery("");
  const [updateProfile, { isLoading: isUploading }] =
    useUpdateProfileMutation();
  const admin = data?.data;

  if (isLoading) {
    return <Spinner size={120} className="h-[65vh]" white />;
  }

  if (isError || !admin) {
    return (
      <ErrorMessage
        className="py-20 text-center"
        message="Failed to load profile. Please try again later."
      />
    );
  }

  const handleImageUpload = (file: File) => {
    const formData = new FormData();
    formData.append("image", file);
    formData.append("data", JSON.stringify({}));

    updateProfile({ formData, id: admin._id })
      .unwrap()
      .then(() => message.success("Profile image updated successfully!"))
      .catch(() => message.error("Failed to update profile image"));
    return false;
  };

  return (
    <div className="bg-primary-green py-8 rounded">
      <div className="bg-[#1D242D] flex items-center justify-center min-h-[200px] px-4">
        <div className="flex items-center gap-x-5">
          <div className="relative size-28 shrink-0">
            <Image
              src={admin.image || userImg}
            fallbackSrc={userImg}
              width={112}
              height={112}
              alt="user image"
              className={`size-28 rounded-full object-cover ${
                isUploading ? "opacity-40" : ""
              }`}
            />
            <Upload
              beforeUpload={handleImageUpload}
              showUploadList={false}
              maxCount={1}
              accept="image/*"
              disabled={isUploading}
              className="absolute bottom-0 right-0"
            >
              <div className="bg-white text-black p-1 rounded-full flex items-center justify-center cursor-pointer">
                <Camera size={16} />
              </div>
            </Upload>
          </div>

          <div className="text-white">
            <h2 className="font-bold text-2xl">{admin.name}</h2>
            <p className="text-xl mt-1">Admin</p>
          </div>
        </div>
      </div>

      {/* forms */}
      <div className="w-full max-w-xl mx-auto mt-10 mb-10 px-4">
        <Tabs
          defaultActiveKey="1"
          centered
          items={[
            {
              key: "1",
              label: "Edit Profile",
              children: <EditProfileForm adminData={admin} />,
            },
            {
              key: "2",
              label: "Change Password",
              children: <ChangePasswordForm />,
            },
          ]}
        />
      </div>
    </div>
  );
};

export default ProfileContainer;
