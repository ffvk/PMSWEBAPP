import { useFormContext } from "react-hook-form";
import StateDropdown from "../../dropdown/StateDropdown";
import CityDropdown from "../../dropdown/CityDropdown";
import CountryDropdown from "../../dropdown/CountryDropdown";

export default function RegisterCustomCSC({ data, type, errors }: any) {
  const { setValue, watch } = useFormContext();
  console.log("errors of zod validation: ", errors);
  const countryId = watch("country_id");

  const stateId = watch("state_id");

  return (
    <>
      <div className="col-12 col-md-6">
        <label className="form-label">
          Country<span className="text-danger">*</span>
        </label>
        {/* <div className="input-group">
          <span className="input-group-text">
            <i className="fa-regular fa-map-pin"></i>
          </span> */}
        <CountryDropdown
          setStatus={(e: any) => setValue("country_id", e.value)}
          data={data}
          type={type}
          addpadding
          error={errors?.state_id?.message}
        />
        {/* </div> */}
      </div>

      <div className="col-12 col-md-6">
        <label className="form-label">
          State<span className="text-danger">*</span>
        </label>
        {/* <div className="input-group">
          <span className="input-group-text">
            <i className="fa-regular fa-map-pin"></i>
          </span> */}



        <StateDropdown
          setStatus={(e: any) => setValue("state_id", e.value)}
          data={data}
          type={type}
          addpadding
          countryId={countryId || data?.country_id}
          error={errors?.state_id?.message}
        />

        {/* </div> */}
      </div>

      <div className="col-12 col-md-6">
        <label className="form-label">
          City<span className="text-danger">*</span>
        </label>
        {/* <div className="input-group">
          <span className="input-group-text">
            <i className="fa-regular fa-map-pin"></i>
          </span> */}

        <CityDropdown
          setStatus={(e: any) => setValue("city_id", e.value)}
          data={data}
          type={type}
          addpadding
          stateId={stateId || data?.state_id}
          error={errors?.city_id?.message}
        />
        {/* </div> */}
      </div>
    </>
  );
}
