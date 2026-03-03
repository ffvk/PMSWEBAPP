import ExpireDateCard from "../cards/ExpireDateCard";
import FleetTonnageCard from "../cards/FleetTonnageCard";
import ShowRecentConvertedInagesCard from "../cards/ShowRecentConvertedImagesCard";
import TotalDeliveredCard from "../cards/TotalDeliveredCard";
import TotalImagesCard from "../cards/TotalImagesCard";
import TotalLimitCard from "../cards/TotalLimitCard";
import TotalOrderCard from "../cards/TotalOrderCard";
import TotalOrderCard2 from "../cards/TotalOrderCard2";
import TotalUsersCard from "../cards/TotalUserCard";
import TransportationCard from "../cards/TransportationCard";

const IndexMain = () => {

  const me = JSON.parse(localStorage.getItem("me") || "{}");
  //  const [me] = useAtom(meAtom);
  const role_id = me.role_id;

  return (
    <div className="row g-4">
      {/* <div className="d-flex"> */}

      {role_id == 1 && (
        <>
          <div className="col-12 col-sm-6 col-xxl-3 px-0 pe-2">
            <TotalOrderCard />
          </div>

          <div className="col-12 col-sm-6 col-xxl-3 px-0 pe-2">
            <TotalDeliveredCard />
          </div>

          <div className="col-12 col-sm-6 col-xxl-3 px-0 pe-2">
            <TotalOrderCard2 />
          </div>

          <div className="col-12 col-sm-6 col-xxl-3 px-0 pe-2">
            <TotalUsersCard />
          </div>
        </>
      )}

      {role_id != 1 && (
        <>
          <div className="col-12 col-sm-6 col-xxl-4 px-0 pe-2">
            <TotalImagesCard />
          </div>

          <div className="col-12 col-sm-6 col-xxl-4 px-0 pe-2">
            <TotalLimitCard />
          </div>

          <div className="col-12 col-sm-6 col-xxl-4 px-0 pe-2">
            <ExpireDateCard />
          </div>

        </>
      )}



      {/* 
      <div className="col-12 col-sm-6 col-xxl-3">
        <ReturnPendingCard />
      </div> */}




      {/* </div> */}

      <div className="col-12 col-lg-7 col-xxl-8 mt-3">
        <div className="row g-4">
          <div className="col-12 panel">
            <TransportationCard />
          </div>
        </div>
      </div>

      {role_id == 1 && (
        <>
          <div className="col-12 col-lg-5 col-xxl-4 mt-3">
            {/* <ShipmentHistoryCard /> */}
            <FleetTonnageCard />
          </div>
        </>
      )}

      {role_id != 1 && (
        <>
          <div className="col-12 col-lg-5 col-xxl-4 mt-3">
            {/* <ShipmentHistoryCard /> */}
            <ShowRecentConvertedInagesCard />
          </div>
        </>
      )}



      <div className="row my-4 gap-2">
        <div className="col-12 col-xxl-12 panel">
          {/* <FleetTonnageCard /> */}
        </div>

        {/* <div className="col-5 panel">
          <OverviewPerformanceCard />
        </div> */}
      </div>
    </div>
  );
};
export default IndexMain;
