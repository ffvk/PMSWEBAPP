import { useRef, useState } from "react";
import { conversionStatusTypeOptions, convertedTypeOptions, feedBackStatusTypeOptions, feedBackTypeOptions, isActiveOptions, paymentStatusOptions } from "../../enums/enum";
import SubscriptionPlan from "../dropdown/SubscriptionPlaneDropdown";
import RolesFilterDropdown from "../dropdown/RoleFilterDropdown";
import UserFilterDropdown from "../dropdown/UserFilterDropdown";
import Select from "react-select";

type Props = {
  showRoleName?: boolean;
  showSubsName?: boolean;
  showUserName?: boolean;
  showUser?: boolean;
  showSubscription?: boolean;
  showImage?: boolean;
  showPaymentHistory?: boolean;
  onFilter: (filters: any) => void;
  onPageSizeChange: (pageSize: number) => void;
  refresh: (parent?: any) => void;
  showFeedBack?: boolean;
  showEmail?: boolean;
  showIsActive?: boolean;
};

const TableFilter2 = ({
  showRoleName,
  showSubsName,
  showUserName,
  showUser,
  showImage,
  showPaymentHistory,
  onFilter,
  // onPageSizeChange,
  refresh,
  showFeedBack,
  showEmail,
  showIsActive,
}: Props) => {
  const [filters, setFilters] = useState<Record<string, any>>({
    user_name: "",
    email: "",
    phone_number: "",
    role_name: "",
    subscription_plan_name: "",
    subscription_plan_id: null,
    original_file_name: "",
    converted_file_name: "",
    convert_type: "",
    payment_date: "",
    is_active: true,
  });
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [resetTrigger, setResetTrigger] = useState(false);

  const handleSearch = () => onFilter(filters);

  const resetFilters = () => {
    const clearedFilters = {
      user_name: "",
      email: "",
      phone_number: "",
      role_name: "",
      subscription_plan_name: "",
      subscription_plan_id: null,
      original_file_name: "",
      converted_file_name: "",
      convert_type: "",
      payment_date: "",
      start_date: "",
      end_date: "",
      user_id: "",
      role_id: "",
      is_active: true,
    };
    setFilters(clearedFilters);
    setResetTrigger((prev) => !prev); // This triggers child dropdowns to reset
    onFilter(clearedFilters);
    refresh(null);
  };


  const updateFilter = (key: string, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <>
      {" "}
      <div className="w-auto d-flex w-100 d-flex  ">
        <div className="w-100 " id="tableFilter-3">
          <div className="accordion " id="filterAccordion">
            <div className="accordion-item ">
              <h2 className="accordion-header ">
                <button
                  ref={buttonRef}
                  className={`accordion-button p-2 text-start w-100  shadow-none  ${isOpen ? "" : "collapsed"
                    }`}
                  style={{ fontSize: "14px" }}
                  type="button"
                  onClick={() => setIsOpen((prev) => !prev)}
                >
                  <i className="fa-solid fa-magnifying-glass ms-3 me-4"></i>
                  <span style={{ color: isOpen ? "#2a2a2a" : "#6c757d", opacity: isOpen ? 1 : 0.7, }}>
                    <span className="me-1">Search by</span>
                    {showUserName && "User Name , "}
                    {showEmail && "Email ,"}
                    {showUser && " Phone Number , "}
                    {showRoleName && "Role Name , "}
                    {showSubsName && "Subscription , "}
                    {showIsActive && "Is Active"}
                    {showImage &&
                      "Original File Name , Converted File Name , Conversion Status , Convert Type"}
                    {showPaymentHistory && "From Date , To Date , Payment Status"}
                    {showFeedBack && " Feedback Type , Feedback Status"}
                  </span>
                </button>
              </h2>

              <div
                ref={dropdownRef}
                className={`accordion-collapse ${isOpen ? "show" : "collapse"}`}
              >
                <div className="accordion-body">
                  <div className="filters-wrapper ">


                    {showUserName && (
                      <div className=" btn-box">

                        <UserFilterDropdown
                          resetTrigger={resetTrigger}
                          onUserFilterDropdownChange={(user_id) =>
                            updateFilter(
                              "user_id",
                              user_id
                            )
                          } />
                      </div>
                    )}

                    {showEmail && (
                      <>
                        <div className=" btn-box">
                          <input
                            type="text"
                            className="form-control placeholder-muted"
                            placeholder="Email"
                            value={filters.email}
                            onChange={(e) =>
                              updateFilter("email", e.target.value)
                            }
                          />
                        </div>
                      </>

                    )}

                    {showUser && (
                      <>

                        <div className=" btn-box">
                          <input
                            type="text"
                            className="form-control placeholder-muted"
                            placeholder="Phone Number"
                            value={filters.phone_number}
                            onChange={(e) =>
                              updateFilter("phone_number", e.target.value)
                            }
                          />
                        </div>
                      </>
                    )}

                    {showRoleName && (
                      <>
                        <div className=" btn-box">
                          <RolesFilterDropdown
                            resetTrigger={resetTrigger}
                            onRoleChange={(role_id) =>
                              updateFilter("role_id", role_id)
                            } />
                        </div>
                      </>
                    )}

                    {showSubsName && (
                      <>
                        <SubscriptionPlan
                          resetTrigger={resetTrigger}
                          onSubscriptionPlanChange={(subscription_plan_id) =>
                            updateFilter(
                              "subscription_plan_id",
                              subscription_plan_id
                            )
                          }
                        />
                      </>
                    )}

                    {showIsActive && (

                      <>
                        <div className="btn-box">
                          <Select
                            options={isActiveOptions}
                            value={
                              isActiveOptions.find((opt) => opt.value === filters.is_active) || null
                            }
                            onChange={(selectedOption) =>
                              updateFilter("is_active", selectedOption ? selectedOption.value : null)
                            }
                            placeholder="Select Active Status"
                            isClearable={true}
                            styles={{
                              control: (provided) => ({
                                ...provided,
                                minHeight: "38px",
                                backgroundColor: "transparent",
                                color: "#222222",
                                fontSize: 14,
                                borderColor: "#222323",
                              }),
                              placeholder: (provided) => ({
                                ...provided,
                                color: 'rgba(0, 0, 0, 0.5)', // lower opacity
                                fontSize: 14,
                              }),
                            }}
                          />
                        </div>
                      </>

                    )}

                    {showImage && (
                      <>
                        <div className=" btn-box">
                          <input
                            type="text"
                            className="form-control placeholder-muted"
                            placeholder="Original File Name"
                            value={filters.original_file_name}
                            onChange={(e) =>
                              updateFilter("original_file_name", e.target.value)
                            }
                          />
                        </div>

                        <div className=" btn-box">
                          <input
                            type="text"
                            className="form-control placeholder-muted"
                            placeholder="Converted File Name"
                            value={filters.converted_file_name}
                            onChange={(e) =>
                              updateFilter(
                                "converted_file_name",
                                e.target.value
                              )
                            }
                          />
                        </div>

                        <div className="btn-box" >
                          <Select
                            options={conversionStatusTypeOptions}
                            value={conversionStatusTypeOptions.find(
                              (opt) => opt.value === filters.file_status
                            ) || null}
                            onChange={(selectedOption) =>
                              updateFilter("file_status", selectedOption ? selectedOption.value : "")
                            }
                            placeholder="Select Conversion Status"
                            isClearable={true}
                            styles={{
                              control: (provided) => ({
                                ...provided, minHeight: '38px', backgroundColor: "transparent",
                                color: "#222222",
                                fontSize: 14,
                                borderColor: "#222323",
                              }),
                              placeholder: (provided) => ({
                                ...provided,
                                color: 'rgba(0, 0, 0, 0.5)', // lower opacity
                                fontSize: 14,
                              }),
                            }}
                          />
                        </div>

                        <div className="btn-box" >
                          <Select
                            options={convertedTypeOptions}
                            value={convertedTypeOptions.find(
                              (opt) => opt.value === filters.convert_type
                            ) || null}
                            onChange={(selectedOption) =>
                              updateFilter("convert_type", selectedOption ? selectedOption.value : "")
                            }
                            placeholder="Select Convert Type"
                            isClearable={true}
                            styles={{
                              control: (provided) => ({
                                ...provided, minHeight: '38px', backgroundColor: "transparent",
                                color: "#222222",
                                fontSize: 14,
                                borderColor: "#222323",
                              }),
                              placeholder: (provided) => ({
                                ...provided,
                                color: 'rgba(0, 0, 0, 0.5)', // lower opacity
                                fontSize: 14,
                              }),
                            }}
                          />
                        </div>
                      </>
                    )}

                    {showPaymentHistory && (
                      <>

                        <div
                          className="btn-box position-relative"
                          onClick={() => (document.getElementById("startDate") as HTMLInputElement)?.showPicker?.()}
                        >
                          <input
                            type="date"
                            id="startDate"
                            className="form-control pe-5 "
                            value={filters.start_date}
                            onChange={(e) => updateFilter("start_date", e.target.value)}
                            onFocus={(e) => {
                              e.currentTarget.style.color = "#000";
                              e.currentTarget.nextElementSibling?.classList.add("invisible");
                            }}
                            onBlur={(e) => {
                              if (!filters.start_date) {
                                e.currentTarget.style.color = "transparent";
                                e.currentTarget.nextElementSibling?.classList.remove("invisible");
                              }
                            }}
                            style={{ color: filters.start_date ? "#000" : "transparent" }}
                          />
                          <span
                            className={`position-absolute top-50 start-0 translate-middle-y ms-3 text-muted ${filters.start_date ? "invisible" : ""
                              }`}
                            style={{ pointerEvents: "none" }}
                          >
                            From Date
                          </span>
                        </div>

                        <div
                          className="btn-box position-relative"
                          onClick={() => (document.getElementById("endDate") as HTMLInputElement)?.showPicker?.()}
                        >
                          <input
                            type="date"
                            id="endDate"
                            className="form-control pe-5"
                            value={filters.end_date}
                            onChange={(e) => updateFilter("end_date", e.target.value)}
                            onFocus={(e) => {
                              e.currentTarget.style.color = "#000";
                              e.currentTarget.nextElementSibling?.classList.add("invisible");
                            }}
                            onBlur={(e) => {
                              if (!filters.end_date) {
                                e.currentTarget.style.color = "transparent";
                                e.currentTarget.nextElementSibling?.classList.remove("invisible");
                              }
                            }}
                            style={{ color: filters.end_date ? "#000" : "transparent" }}
                          />
                          <span
                            className={`position-absolute top-50 start-0 translate-middle-y ms-3 text-muted ${filters.end_date ? "invisible" : ""
                              }`}
                            style={{ pointerEvents: "none" }}
                          >
                            To Date
                          </span>
                        </div>

                        <div className="btn-box">
                          <Select
                            options={paymentStatusOptions}
                            value={
                              paymentStatusOptions.find(
                                (opt) => opt.value === filters.payment_status
                              ) || null
                            }
                            onChange={(selectedOption) =>
                              updateFilter("payment_status", selectedOption ? selectedOption.value : "")
                            }
                            placeholder="Select Payment Status"
                            isClearable={true}
                            styles={{
                              control: (provided) => ({
                                ...provided,
                                minHeight: "38px",
                                backgroundColor: "transparent",
                                color: "#222222",
                                fontSize: 14,
                                borderColor: "#222323",
                              }),
                              placeholder: (provided) => ({
                                ...provided,
                                color: 'rgba(0, 0, 0, 0.5)', // lower opacity
                                fontSize: 14,
                              }),
                            }}
                          />
                        </div>

                      </>
                    )}

                    {showFeedBack && (

                      <>
                        <div className="btn-box" >
                          <Select
                            options={feedBackTypeOptions}
                            value={feedBackTypeOptions.find(
                              (opt) => opt.value === filters.feed_back_type
                            ) || null}
                            onChange={(selectedOption) =>
                              updateFilter("feed_back_type", selectedOption ? selectedOption.value : "")
                            }
                            placeholder="Select Feedback Type"
                            isClearable={true}
                            styles={{
                              control: (provided) => ({
                                ...provided, minHeight: '38px', backgroundColor: "transparent",
                                color: "#222222",
                                fontSize: 14,
                                borderColor: "#222323",
                              }),
                              placeholder: (provided) => ({
                                ...provided,
                                color: 'rgba(0, 0, 0, 0.5)', // lower opacity
                                fontSize: 14,
                              }),
                            }}
                          />
                        </div>

                        <div className="btn-box" >
                          <Select
                            options={feedBackStatusTypeOptions}
                            value={feedBackStatusTypeOptions.find(
                              (opt) => opt.value === filters.feed_back_status
                            ) || null}
                            onChange={(selectedOption) =>
                              updateFilter("feed_back_status", selectedOption ? selectedOption.value : "")
                            }
                            placeholder="Select Feedback Status"
                            isClearable={true}
                            styles={{
                              control: (provided) => ({
                                ...provided, minHeight: '38px', backgroundColor: "transparent",
                                color: "#222222",
                                fontSize: 14,
                                borderColor: "#222323",
                              }),
                              placeholder: (provided) => ({
                                ...provided,
                                color: 'rgba(0, 0, 0, 0.5)', // lower opacity
                                fontSize: 14,
                              }),
                            }}
                          />
                        </div>
                      </>

                    )}

                    <div className="d-flex gap-4 ">
                      {/* <div className="btn-box border rounded"> */}
                      <button
                        type="button"
                        className="btn btn-sm border"
                        onClick={resetFilters}
                      >
                        Cancel
                      </button>
                      {/* </div> */}
                      <button
                        type="button"
                        className="w-full @xl:w-auto btn btn-sm btn-primary"
                        onClick={handleSearch}
                      >
                        Search
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TableFilter2;
