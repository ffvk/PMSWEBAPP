import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import TableBottomControls from "../../components/utils/TableBottomControls";
import TableHeader from "../../components/header/table-header/TableHeader";
import { useState } from "react";
import { useQuery } from "react-query";
import { toast } from "react-toastify";
import { allDriverHeaderData } from "../../data/index2";
import PermissionTable from "../../components/table/permissions/permissionTable";
import { fetchMenuPermissionAPI } from "../../services/menuPermission-service";

const PermissionPage = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm] = useState("");

    const dataPerPage = 10;

    // const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    //     setSearchTerm(e.target.value.toLowerCase());
    // };

    const { data, refetch, isLoading, isError } = useQuery(
        "Permissions",
        async () => {
            try {
                const response = await fetchMenuPermissionAPI();
                return response;
            } catch (error: any) {
                toast.error(error.message || "Error fetching permissions");
                return [];
            }
        }
    );

    if (isError) return <p>Error fetching permissions.</p>;

    // Ensure `data` is an array
    const permissions = data ?? [];

    // Filtering logic
    const filteredData = permissions.filter(
        (role: any) =>
            role.role_name?.toLowerCase().includes(searchTerm) ||
            role.menus?.some((menu: any) =>
                menu.menu_name.toLowerCase().includes(searchTerm)
            )
    );

    // Pagination logic
    const indexOfLastData = currentPage * dataPerPage;
    const indexOfFirstData = indexOfLastData - dataPerPage;
    const currentData = filteredData.slice(indexOfFirstData, indexOfLastData);
    const totalPages = Math.ceil(filteredData.length / dataPerPage);
    const pageNumbers = Array.from(
        { length: totalPages },
        (_, index) => index + 1
    );

    return (
        <div className="row g-4">
            <div className="col-12">
                <div className="panel">
                    <div className="px-4 pt-2">
                        <TableHeader
                            tableHeading="All Permissions"
                            tableHeaderData={allDriverHeaderData}
                            link="/create-permission"
                            showAddLink
                        />
                    </div>
                    <div className="panel-body">
                        {/* <TableFilter searchTerm={searchTerm} onSearchChange={handleSearchChange} /> */}
                        <div className="table-responsive">
                            <OverlayScrollbarsComponent>
                                <PermissionTable
                                    tableData={currentData}
                                    refresh={refetch}
                                    isLoading={isLoading}
                                />
                            </OverlayScrollbarsComponent>
                        </div>
                        <TableBottomControls
                            indexOfFirstData={indexOfFirstData}
                            indexOfLastData={indexOfLastData}
                            dataList={filteredData}
                            currentPage={currentPage}
                            totalPages={totalPages}
                            paginate={setCurrentPage}
                            pageNumbers={pageNumbers}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PermissionPage;