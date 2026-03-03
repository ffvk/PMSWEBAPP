import { useEffect, useRef, useState } from "react";
import EmployeeLength from "../utils/dropdowns/EmployeeLength";

type Props = {
  showRoleName?: boolean;
  showSubsName?: boolean;
  showUserName?: boolean;
  showUser?: boolean;
  showSubscription?: boolean;
  showImage?: boolean;
  onFilter: (filters: any) => void;
  onPageSizeChange: (pageSize: number) => void;
  refresh: (parent?: any) => void;
};

const TableFilter3 = ({
  showRoleName,
  showSubsName,
  showUserName,
  showUser,
  showSubscription,
  showImage,
  onFilter,
  onPageSizeChange,
  refresh,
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
  });
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handlePageSizeChange = (size: number) => onPageSizeChange(size);
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node) // ✅ Prevents immediate reopen
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleSearch = () => onFilter(filters);

  const resetFilters = () => {
    setFilters({
      user_name: "",
      email: "",
      phone_number: "",
      role_name: "",
      subscription_plan_name: "",
      subscription_plan_id: null,
      original_file_name: "",
      converted_file_name: "",
      convert_type: "",
    });
    onFilter({
      user_name: "",
      email: "",
      phone_number: "",
      role_name: "",
      subscription_plan_name: "",
      subscription_plan_id: null,
      original_file_name: "",
      converted_file_name: "",
      convert_type: "",
    }); // Reset filters in parent
    refresh(null); // Pass null to the refresh function
  };

  const updateFilter = (key: string, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <>
      {" "}
      <div className="row d-flex justify-content-between">
        <div className="col-10">
          <div className="table-filter-option" id="tableFilter-3">
            <div className="accordion" id="filterAccordion">
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    ref={buttonRef}
                    className={` accordion-button p-2 text-start w-100 shadow-none ${isOpen ? "" : "collapsed"
                      }`}
                    type="button"
                    style={{ fontSize: "14px" }}
                    onClick={() => setIsOpen((prev) => !prev)}
                  >

                    <i className="fa-solid fa-magnifying-glass ms-3 me-4"></i>
                    <span className="text-secondary">
                      Search by  {showRoleName && "Role Name, "}
                      {showSubsName && "Subscription, "}
                      {showUserName && "User Name, "}
                      {showUser &&
                        "Email , Phone Number, "}
                      {showSubscription &&
                        "Subscription Id , "}
                      {showImage && "Original File Name, Converted File Name, Convert Type"}
                    </span>

                  </button>
                </h2>

                <div
                  ref={dropdownRef}
                  className={`accordion-collapse ${isOpen ? "show" : "collapse"
                    }`}
                >
                  <div className="accordion-body">
                    <div className="row g-3">
                      {showRoleName && (
                        <>
                          <div className="col btn-box">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Role Name"
                              value={filters.role_name}
                              onChange={(e) =>
                                updateFilter("role_name", e.target.value)
                              }
                            />
                          </div>
                        </>
                      )}

                      {showSubsName && (
                        <>
                          <div className="col btn-box">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Subscription Plan Name"
                              value={filters.subscription_plan_name}
                              onChange={(e) =>
                                updateFilter(
                                  "subscription_plan_name",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                        </>
                      )}

                      {showUserName && (
                        <div className="col btn-box">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="User Name"
                            value={filters.user_name}
                            onChange={(e) =>
                              updateFilter("user_name", e.target.value)
                            }
                          />
                        </div>
                      )}

                      {showUser && (
                        <>
                          <div className="col btn-box">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Email"
                              value={filters.email}
                              onChange={(e) =>
                                updateFilter("email", e.target.value)
                              }
                            />
                          </div>

                          <div className="col btn-box">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Phone Number"
                              value={filters.phone_number}
                              onChange={(e) =>
                                updateFilter("phone_number", e.target.value)
                              }
                            />
                          </div>
                        </>
                      )}

                      {showSubscription && (
                        <>
                          <div className="col btn-box">
                            <input
                              type="number"
                              className="form-control"
                              placeholder="Plan ID"
                              value={filters.subscription_plan_id}
                              onChange={(e) =>
                                updateFilter(
                                  "subscription_plan_id",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                        </>
                      )}

                      {showImage && (
                        <>
                          <div className="col btn-box">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Original File Name"
                              value={filters.original_file_name}
                              onChange={(e) =>
                                updateFilter(
                                  "original_file_name",
                                  e.target.value
                                )
                              }
                            />
                          </div>

                          <div className="col btn-box">
                            <input
                              type="text"
                              className="form-control"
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

                          <div className="col btn-box">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Convert Type"
                              value={filters.convert_type}
                              onChange={(e) =>
                                updateFilter("convert_type", e.target.value)
                              }
                            />
                          </div>
                        </>
                      )}
                    </div>

                    <div className="d-flex gap-4 mt-4">
                      <div className="btn-box border rounded">
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={resetFilters}
                        >
                          Cancel
                        </button>
                      </div>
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
        <div className="col-2 d-flex justify-content-end position-relative">
          <div className="position-absolute ">
            <label className="d-flex align-items-center gap-2">
              <EmployeeLength onPageSizeChange={handlePageSizeChange} />
            </label>
          </div>
        </div>
      </div>
    </>
  );
};

export default TableFilter3;
