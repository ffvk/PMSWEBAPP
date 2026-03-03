import { useFormContext } from "react-hook-form";
import { useEffect, useState } from "react";
import { Country, State, City } from "country-state-city";

interface CustomCityStateCountryProps {
  errors: any;
  col?: number; // Optional, default will be 4
  showIcon?: boolean;
  iconWidth?: string;
  iconHeight?: string;
  borderClass?: string;
  selectHeight?: string;
  selectBorderRadius?: string;
  type?: "Create" | "Edit" | "View";
}
function CustomCityStateCountry(props: CustomCityStateCountryProps) {
  const {
    errors,
    col = 3,
    showIcon = false,
    iconWidth = "40px",
    iconHeight = "38px",
    borderClass = "border-light",
    selectHeight = "48px",
    selectBorderRadius = "5px",
    type = "Create",
  } = props;
  // const { setValue, watch } = useFormContext();
  const { setValue, watch, trigger, register } = useFormContext();
  const countryId = watch("country_id");
  const stateId = watch("state_id");
  const cityId = watch("city_id");
  // const { setValue, watch, trigger, register } = useFormContext();

  const [countryOptions, setCountryOptions] = useState<any[]>([]);
  const [stateOptions, setStateOptions] = useState<any[]>([]);
  const [cityOptions, setCityOptions] = useState<any[]>([]);

  useEffect(() => {
    setCountryOptions(Country.getAllCountries());
  }, []);

  useEffect(() => {
    register("country_id", { required: "Country is required" });
    register("state_id", { required: "State is required" });
    register("city_id", { required: "City is required" });
  }, [register]);

  // Track previous countryId to only reset state/city if country actually changed (not on initial mount)
  const [prevCountryId, setPrevCountryId] = useState<string | null>(null);
  useEffect(() => {
    if (countryId && typeof countryId === 'string') {
      setStateOptions(State.getStatesOfCountry(countryId));
      // Only reset state/city if country actually changed (not on initial mount)
      if (prevCountryId && prevCountryId !== countryId) {
        setValue("state_id", "");
        setValue("city_id", "");
      }
    } else {
      setStateOptions([]);
      setValue("state_id", "");
      setValue("city_id", "");
    }
    setPrevCountryId(countryId || null);
  }, [countryId, setValue]);

  // Track previous stateId to only reset city if state actually changed (not on initial mount)
  const [prevStateId, setPrevStateId] = useState<string | null>(null);
  useEffect(() => {
    if (countryId && stateId && typeof countryId === 'string' && typeof stateId === 'string') {
      setCityOptions(City.getCitiesOfState(countryId, stateId));
      if (prevStateId && prevStateId !== stateId) {
        setValue("city_id", "");
      }
    } else {
      setCityOptions([]);
      setValue("city_id", "");
    }
    setPrevStateId(stateId || null);
  }, [countryId, stateId, setValue]);

  const colClass = `col-${col}`;

  const iconStyles = {
    flexShrink: 0,
    width: iconWidth,
    height: iconHeight,
  };

  const spanClasses = [
    "input-group-text",
    borderClass === "border-light"
      ? "form-control custom-light-border"
      : "border-dark",
    "border-end-0", // Bootstrap class to remove right border
    "rounded-0", // Remove all border-radius
    "rounded-start", // Optional: Keep left-side rounded only
  ].join(" ");

  return (
    <>
      <div className={colClass}>
        <label className="form-label">
          Country<span className="text-danger">*</span>
        </label>

        <div style={{ display: "flex", alignItems: "center" }}>
          {showIcon && (
            // <span className={`input-group-text border-dark ${darkMode ? " border-light" : "border-dark"}`} style={iconStyles}>
            <span className={` ${spanClasses}`} style={iconStyles}>
              <i className="fa-regular fa-globe icon"></i>
            </span>
          )}

          <div style={{ flexGrow: 1.5 }}>
            <select
              className="form-control"
              style={{ width: "100%", height: selectHeight, borderRadius: selectBorderRadius }}
              value={countryId || ''}
              disabled={type === "View"}
              onChange={e => {
                // setValue("country_id", e.target.value || null);
                // trigger("country_id");
                const value = e.target.value;
                setValue("country_id", value ?? ""); //  correct field
                trigger("country_id");
              }}
            >
              <option value="">Select Country</option>
              {countryOptions.map((country: any) => (
                <option key={country.isoCode} value={country.isoCode}>
                  {country.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        {errors.country_id && (
          <p className="text-danger">{errors?.country_id?.message}</p>
        )}
      </div>

      <div className={colClass}>
        <label className="form-label">
          State <span className="text-danger">*</span>
        </label>

        <div style={{ display: "flex", alignItems: "center" }}>
          {showIcon && (
            <span className={spanClasses} style={iconStyles}>
              <i className="fa-regular fa-map icon"></i>
            </span>
          )}

          <div style={{ flexGrow: 1.5 }}>
            <select
              className={`form-control ${!countryId ? "select-disabled" : ""}`}
              style={{ width: "100%", height: selectHeight, borderRadius: selectBorderRadius }}
              value={stateId || ''}
              disabled={type === "View" || !countryId}
              onChange={e => {
                // setValue("state_id", e.target.value || null);
                // trigger("state_id");
                const value = e.target.value;
                setValue("state_id", value ?? ""); //  correct field
                trigger("state_id");
              }}
            // disabled={!countryId}
            >
              <option value="">Select State</option>
              {stateOptions.map((state: any) => (
                <option key={state.isoCode} value={state.isoCode}>
                  {state.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        {errors.state_id && (
          <p className="text-danger">{errors?.state_id?.message}</p>
        )}
      </div>

      <div className={colClass}>
        <label className="form-label">
          City<span className="text-danger">*</span>
        </label>
        <div style={{ display: "flex", alignItems: "center" }}>
          {showIcon && (
            <span className={spanClasses} style={iconStyles}>
              <i className="fa-regular fa-building icon"></i>
            </span>
          )}
          <div style={{ flexGrow: 2 }}>
            <select
              className={`form-control ${!stateId ? "select-disabled" : ""}`}
              style={{ width: "100%", height: selectHeight, borderRadius: selectBorderRadius }}
              value={cityId || ''}
              disabled={type === "View" || !stateId}
              onChange={e => {
                // setValue("city_id", e.target.value || null);
                // trigger("city_id");
                const value = e.target.value;
                setValue("city_id", value ?? ""); //  correct field
                trigger("city_id");
              }}
            // disabled={!stateId}
            >
              <option value="">Select City</option>
              {cityOptions.map((city: any) => (
                <option key={city.name} value={city.name}>
                  {city.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        {errors.city_id && (
          <p className="text-danger">{errors?.city_id?.message}</p>
        )}
      </div>
    </>
  );
}

export default CustomCityStateCountry;
