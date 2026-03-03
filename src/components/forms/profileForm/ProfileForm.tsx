import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { profileSchema, ProfileSchema } from "../../../schema/profile.schema";
import { updateUserAPI } from "../../../services/user-service";
import CustomCityStateCountry from "../cityStateCountry/CustomCityStateCountry";

type Props = {
  profileData: any;
  type?: "Create" | "Edit" | "View";
  // refetchProfile: () => void;
};

const ProfileForm = ({ profileData }: Props) => {
  const methods = useForm<ProfileSchema>({
    resolver: zodResolver(profileSchema),
    defaultValues: profileData || {},
  });
  const navigate = useNavigate();

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = methods;

  const onSubmit: SubmitHandler<ProfileSchema> = async (formData) => {
    try {
      const payload = {
        ...formData,
        role_id: profileData.role_id,
      };

      const result = await updateUserAPI(profileData.user_id, payload);
      toast.success(result.message || "Profile updated successfully");
      // refetchProfile();
      navigate("/profile");
    } catch (error) {
      toast.error("An error occurred while updating profile");
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="public-information mb-4">
          <div className="row g-4">
            <div className="col-lg-3">
              <div className="admin-profile mb-5">
                <div className="image-wrap">
                  <div className="part-img rounded-circle overflow-hidden">
                    {/* <img src="src/assets/defaultUserImg.webp" alt="profile" /> */}
                    <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 24 24' fill='gray'><circle cx='12' cy='7' r='5'/><path d='M12 14c-4.418 0-8 2.239-8 5v1h16v-1c0-2.761-3.582-5-8-5z'/></svg>" alt="profile" />

                  </div>
                  {/* <button type="button" className="image-change">
                    <i className="fa-light fa-camera"></i>
                  </button> */}
                </div>
                <span className="admin-role d-flex gap-2">
                  <span
                    className="mr-2 text-truncate d-inline-block"
                    style={{ maxWidth: "150px" }}
                    title={`${profileData.first_name} ${profileData.last_name}`}>
                    {`${profileData.first_name} ${profileData.last_name}`}</span>

                  {/* <span>{profileData.last_name}</span> */}
                  <p>({profileData.role_name})</p>
                </span>
              </div>
            </div>

            <div className="col-lg-9">
              <div className="row g-3">
                <div className="col-sm-4">
                  <label className="form-label">
                    First Name<span className="text-danger">*</span>
                  </label>
                  <div className="input-group">
                    <span className="input-group-text bold border border-black">
                      <i className="fa-light fa-user"></i>
                    </span>
                    <input
                      type="text"
                      {...register("first_name")}
                      className="form-control"
                      placeholder="First Name"
                    />
                  </div>
                  {errors?.first_name && (
                    <p className="text-danger">{errors?.first_name.message}</p>
                  )}
                </div>

                <div className="col-sm-4">
                  <label className="form-label">
                    Last Name<span className="text-danger">*</span>
                  </label>
                  <div className="input-group">
                    <span className="input-group-text bold border border-black">
                      <i className="fa-light fa-user"></i>
                    </span>
                    <input
                      type="text"
                      {...register("last_name")}
                      className="form-control"
                      placeholder="Last Name"
                    />
                  </div>
                  {errors?.last_name && (
                    <p className="text-danger">{errors?.last_name.message}</p>
                  )}
                </div>

                <div className="col-sm-4">
                  <label className="form-label">
                    Email<span className="text-danger">*</span>
                  </label>
                  <div className="input-group">
                    <span className="input-group-text bold border border-black">
                      <i className="fa-light fa-envelope"></i>
                    </span>
                    <input
                      type="email"
                      {...register("email")}
                      className="form-control"
                      placeholder="Email"
                    />
                  </div>
                  {errors?.email && (
                    <p className="text-danger">{errors?.email.message}</p>
                  )}
                </div>

                <div className="col-sm-4">
                  <label className="form-label">
                    Phone Number<span className="text-danger">*</span>
                  </label>
                  <div className="input-group">
                    <span className="input-group-text bold border border-black">
                      <i className="fa-light fa-phone"></i>
                    </span>
                    <input
                      type="text"
                      {...register("phone_number")}
                      className="form-control"
                      placeholder="Phone Number"
                    />
                  </div>

                  {errors?.phone_number && (
                    <p className="text-danger">
                      {errors?.phone_number.message}
                    </p>
                  )}
                </div>

                <CustomCityStateCountry
                  // data={profileData}
                  // type={type}
                  errors={errors}
                  col={4}
                  showIcon
                  // offBorderRadius
                  borderClass="border-dark"
                  selectHeight="38px"
                  selectBorderRadius="0px 5px 5px 0px"
                />

                <div className="col-12">
                  <label className="form-label">
                    Address<span className="text-danger">*</span>
                  </label>
                  <textarea
                    {...register("address")}
                    className="form-control h-150-p"
                    placeholder="Address"
                  ></textarea>
                </div>
                {errors?.address && (
                  <p className="text-danger">{errors?.address.message}</p>
                )}
              </div>

              <div className="d-flex justify-content-end ms-3 mt-3 gap-2 ">
                <Link className="btn btn-sm border" to={"/profile"}>
                  Cancel
                </Link>

                <button type="submit" className="btn btn-sm btn-primary">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </FormProvider>
  );
};

export default ProfileForm;
