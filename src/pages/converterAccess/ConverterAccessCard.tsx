import { useAtom } from 'jotai';
import { useState } from 'react';
import { FaCube, FaDatabase, FaFileMedical, FaFlask, FaImage, FaMicroscope, FaPhotoVideo, FaShareAlt, FaUserSecret, FaVideo } from 'react-icons/fa'; // You can replace this with your own icon/image
import { useNavigate } from 'react-router-dom';
import SubscribePlanModal from '../../components/modal/SubscribePlanModal';
import { ConvertedType, convertedTypeOptions } from '../../enums/enum';
import SubPlanLimitHooks from '../../hooks/SubPlanLimitHooks';
import { converterTypeAtom } from '../../redux/jotaiStore/converterTypeAtom';
import { meAtom } from '../../redux/jotaiStore/planLimitAtom';

export const ConvertedTypeOptions: {
    value: ConvertedType;
    label: string;
    description: string;
    // icon: JSX.Element;
}[] = [
    {
        value: ConvertedType.DICOM,
        description: "Turn everyday images into medical-grade DICOM files.",
        icon: <FaFileMedical />,
    },
    {
        value: ConvertedType.NIFTI_JPEG,
        description: "Visualize research data in simple image formats.",
        icon: <FaMicroscope />,
    },
    {
        value: ConvertedType.NIFTI,
        description: "Bring research data into clinical workflows.",
        icon: <FaFlask />,
    },
    {
        value: ConvertedType.TIFF_JPEG,
        description: "Convert high-resolution scans to shareable formats.",
        icon: <FaImage />,
    },
    {
        value: ConvertedType.DICOM_DEID,
        description: "Protect patient privacy without losing data integrity.",
        icon: <FaUserSecret />,
    },
    {
        value: ConvertedType.DICOM_JPEG,
        description: "Simplify DICOM for easy viewing and sharing.",
        icon: <FaShareAlt />,
    },
    {
        value: ConvertedType.NRRD_JPEG,
        description: "Convert volumetric data to accessible visuals.",
        icon: <FaCube />,
    },
    {
        value: ConvertedType.VIDEO_JPEG,
        description: "Capture frames from videos with surgical precision.",
        icon: <FaVideo />,
    },
    {
        value: ConvertedType.DICOM_VIDEO,
        description: "Convert multi-frame and 3D DICOM files to video file.",
        icon: <FaPhotoVideo />,
    },
    {
        value: ConvertedType.FILES_HDF5,
        description: "Convert one or multiple files (csv, tsv, xlsx and json) to single HDF5 file.",
        icon: <FaDatabase />,
    },
].map((item) => ({
    ...item,
    label: convertedTypeOptions.find((opt) => opt.value === item.value)?.label || '',
}));

const ConverterAccessCard = () => {
    const navigate = useNavigate();
    const [me] = useAtom(meAtom);
    const roleId = me?.role_id;
    const hasActivePlan = !!me?.subscription_plan_id;
    const { planLimitExpired } = SubPlanLimitHooks();
    const [conversionType, setConversionType] = useAtom(converterTypeAtom);
    const [showSubscribeModal, setShowSubscribeModal] = useState(false);

    const handleCardClick = (selectedType: ConvertedType) => {
        setConversionType(selectedType);

        if (roleId === 3 && (!hasActivePlan || planLimitExpired)) {
            setShowSubscribeModal(true);
        } else {
            navigate(`/multiple-files`);
        }
    };

    return (
        <div className="container mt-4">
            <div className="row g-2"> {/* Reduced gap from g-4 to g-2 */}
                {ConvertedTypeOptions.map(({ value, label, description, }) => (
                    <div
                        key={value}
                        className="col-12 col-sm-6 col-md-4 col-lg-3" // increased card width
                        onClick={() => handleCardClick(value)}
                        style={{
                            cursor: 'pointer',
                        }}
                    >
                        <div
                            className="card text-center shadow-sm h-100"
                            style={{
                                borderRadius: '16px',
                                padding: '24px', // slightly increased padding
                                transition: 'border 0.3s ease, transform 0.3s ease',
                                border: '1px solid transparent',
                            }}
                            onMouseEnter={(e) => {
                                const card = e.currentTarget as HTMLDivElement;
                                const iconWrapper = card.querySelector('.icon-wrapper') as HTMLDivElement;
                                card.style.border = '1px solid black';
                                if (iconWrapper) iconWrapper.style.transform = 'scale(1.2)';
                            }}
                            onMouseLeave={(e) => {
                                const card = e.currentTarget as HTMLDivElement;
                                const iconWrapper = card.querySelector('.icon-wrapper') as HTMLDivElement;
                                card.style.border = '1px solid transparent';
                                if (iconWrapper) iconWrapper.style.transform = 'scale(1)';
                            }}
                        >
                            {/* <div
                                className="d-flex mb-3 icon-wrapper"
                                style={{
                                    width: '52px', // slightly larger icon box
                                    height: '52px',
                                    backgroundColor: '#ffe8e5',
                                    borderRadius: '10px',
                                    transition: 'transform 0.3s ease',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                <span style={{ color: '#f24e1e', fontSize: '22px', }}>
                                    {icon}
                                </span>
                            </div > */}
                            <h5
                                className="card-title mb-1"
                                style={{
                                    fontWeight: 600,
                                    textAlign: 'left',
                                    fontSize: '16px',
                                    lineHeight: '1.4',
                                }}
                            >
                                {label}
                            </h5>
                            <p
                                className="card-text text-muted"
                                style={{
                                    fontSize: '14px',
                                    textAlign: 'left',
                                    lineHeight: '1.5',
                                    marginBottom: 0,
                                }}
                            >
                                {description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {
                showSubscribeModal && roleId === 3 && (
                    <SubscribePlanModal key={conversionType} />
                )
            }
        </div >



    );

};

export default ConverterAccessCard;
