
type ConvertorDetailsProps = {
    label: string;
};

const ConvertorDetails = ({ label }: ConvertorDetailsProps) => {

    return (
        <div >
            {label === "Normal Image to DICOM" && (
                <div className="container my-3 p-4 bg-white shadow rounded w-100%">
                    <h2 className="text-center mb-4 text-primary fw-bold display-6">
                        Normal Image to DICOM
                    </h2>

                    <p className="text-center mb-3 fs-5 fw-semibold text-dark">
                        <strong>Purpose:</strong>📷 Turn everyday images into medical-grade DICOM files.
                    </p>

                    <ul className="ps-3 mb-4">
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Converts standard image formats (JPEG, PNG, etc.) into fully compatible DICOM files.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Supports single and batch conversion of input images.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Ideal for integrating scanned reports, photographs, or other visuals into PACS systems.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Basic metadata and patient details are added to the converted DICOM image to ensure clinical traceability and system-wide interoperability.</span>
                        </li>
                    </ul>

                    <div className="mb-3">
                        <p className="fw-semibold fs-5 text-dark mb-2">Input Image Format:</p>
                        <ul className="ps-3">
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>2D input image file with the extensions: .jpeg, .png, etc.</span>
                            </li>
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>Image may be color or greyscale.</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <p className="fw-semibold fs-5 text-dark mb-2">Output Image Format:</p>
                        <ul className="ps-3">
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>2D DICOM image with basic metadata in the DICOM header.</span>
                            </li>
                        </ul>
                    </div>
                </div>


            )}

            {label === "DICOM to JPEG" && (
                <div className="container my-3 p-4 bg-white shadow rounded w-100%">
                    <h2 className="text-center mb-4 text-primary fw-bold display-6">
                        DICOM to JPEG
                    </h2>

                    <p className="text-center mb-3 fs-5 fw-semibold text-dark">
                        <strong>Purpose:</strong>🖼 Simplify DICOM for easy viewing and sharing.
                    </p>

                    <ul className="ps-3 mb-4">
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Convert single 2D, multi-frame, and 3D volumetric DICOM images into high-quality JPEG files while preserving essential visual information.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Perfect for non-clinical sharing, documentation, and reports — no need for specialized viewers. It provides improved accessibility and compatibility, smaller file size.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Supports integration with ML/AI pipelines, rapid prototyping, and UI development.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Supports single and batch conversion.</span>
                        </li>
                    </ul>

                    <div className="mb-3">
                        <p className="fw-semibold fs-5 text-dark mb-2">Input Image Format:</p>
                        <ul className="ps-3">
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>Single-frame 2D color and greyscale DICOM image with the extension .dcm.</span>
                            </li>
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>Multi-frame DICOM images (single image) with the extension .dcm.</span>
                            </li>
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>3D DICOM images (provided in a zipped file).</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <p className="fw-semibold fs-5 text-dark mb-2">Output Image Format:</p>
                        <ul className="ps-3">
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>Single-frame 2D color and greyscale DICOM image → single JPEG image.</span>
                            </li>
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>Multi-frame DICOM image (single image) → ZIP file containing all frames.</span>
                            </li>
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>3D DICOM image (zipped file) → ZIP file containing all slices.</span>
                            </li>
                        </ul>
                    </div>
                </div>
            )}

            {label === "NIFTI to DICOM" && (
                <div className="container my-3 p-4 bg-white shadow rounded w-100%">
                    <h2 className="text-center mb-4 text-primary fw-bold display-6">
                        NIfTI to DICOM
                    </h2>

                    <p className="text-center mb-3 fs-5 fw-semibold text-dark">
                        <strong>Purpose:</strong> 🔄 Bring research data into clinical workflows.
                    </p>

                    <ul className="ps-3 mb-4">
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Transform NIfTI files into standard DICOM format for use in hospital systems, radiology tools, and PACS environments.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Useful for research groups translating neuroimaging data into real-world clinical practice.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Promotes clinical integration, regulatory and workflow compliance, interoperability, metadata enrichment, and supports AI and quantitative imaging pipelines and data harmonization.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Supports single and batch conversion.</span>
                        </li>
                    </ul>

                    <div className="mb-3">
                        <p className="fw-semibold fs-5 text-dark mb-2">Input Image Format:</p>
                        <ul className="ps-3">
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>Valid NIfTI file (.nii or .nii.gz).</span>
                            </li>
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>The software accepts 2D, 3D, and 4D NIfTI images.</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <p className="fw-semibold fs-5 text-dark mb-2">Output Image Format:</p>
                        <ul className="ps-3">
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>Set of output DICOM files with basic metadata embedded.</span>
                            </li>
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>The output files will be provided in a zipped file.</span>
                            </li>
                        </ul>
                    </div>
                </div>

            )}

            {label === "NIFTI to JPEG" && (
                <div className="container my-3 p-4 bg-white shadow rounded w-100%">
                    <h2 className="text-center mb-4 text-primary fw-bold display-6">
                        NIfTI to JPEG
                    </h2>

                    <p className="text-center mb-3 fs-5 fw-semibold text-dark">
                        <strong>Purpose:</strong> 🧠 Visualize research data in simple image formats.
                    </p>

                    <ul className="ps-3 mb-4">
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Generate JPEG previews from NIfTI files for presentations, research summaries, or dataset inspections and integration with AI/ML workflows.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>This tool enables fast access to complex imaging without needing dedicated neuroimaging software.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Supports single and batch conversion.</span>
                        </li>
                    </ul>

                    <div className="mb-3">
                        <p className="fw-semibold fs-5 text-dark mb-2">Input Image Format:</p>
                        <ul className="ps-3">
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>Valid NIfTI file (.nii or .nii.gz).</span>
                            </li>
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>The software accepts 2D, 3D, and 4D NIfTI images.</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <p className="fw-semibold fs-5 text-dark mb-2">Output Image Format:</p>
                        <ul className="ps-3">
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>JPEG files in a zipped file.</span>
                            </li>
                        </ul>
                    </div>
                </div>

            )}

            {label === "TIFF to JPEG" && (

                <div className="container my-3 p-4 bg-white shadow rounded w-100%">
                    <h2 className="text-center mb-4 text-primary fw-bold display-6">
                        TIFF to JPEG
                    </h2>

                    <p className="text-center mb-3 fs-5 fw-semibold text-dark">
                        <strong>Purpose:</strong> 🖼 Convert high-resolution scans to shareable formats.
                    </p>

                    <ul className="ps-3 mb-4">
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Transform TIFF images into universally supported JPEG files.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Ideal for reducing file size, improving compatibility, and making high-bit depth or microscopy images easier to distribute.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Supports single and batch conversion.</span>
                        </li>
                    </ul>

                    <div className="mb-3">
                        <p className="fw-semibold fs-5 text-dark mb-2">Input Image Format:</p>
                        <ul className="ps-3">
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>Single-page 2D color and greyscale TIFF image with the extension .tif or .tiff.</span>
                            </li>
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>Multi-page TIFF images with the extension .tif or .tiff.</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <p className="fw-semibold fs-5 text-dark mb-2">Output Image Format:</p>
                        <ul className="ps-3">
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>Single-page 2D color and greyscale TIFF image → single JPEG file.</span>
                            </li>
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>Multi-page TIFF images → ZIP file containing all JPEG files corresponding to each page in the TIFF file.</span>
                            </li>
                        </ul>
                    </div>
                </div>

            )}

            {label === "DICOM to DICOM Deidentification" && (
                <div className="container my-3 p-4 bg-white shadow rounded w-100%">

                    <h2 className="text-center mb-4 text-primary fw-bold display-6">
                        DICOM Deidentification
                    </h2>

                    <p className="text-center mb-3 fs-5 fw-semibold text-dark">
                        <strong>Purpose:</strong> 🔒 Protect patient privacy without losing data integrity.
                    </p>

                    <ul className="ps-3 mb-4">
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Remove sensitive patient information from DICOM files while retaining all imaging data.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Essential for HIPAA/GDPR-compliant research, model training, and public dataset creation.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Enables medical research and AI development, safe data sharing and publication, and federated/multi-center AI training.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>The tool de-identifies the DICOM header based on DICOM standards.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Supports single and batch conversion.</span>
                        </li>
                    </ul>

                    <div className="mb-3">
                        <p className="fw-semibold fs-5 text-dark mb-2">Input Image Format:</p>
                        <ul className="ps-3">
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>Single-frame 2D color and greyscale DICOM image with the extension .dcm.</span>
                            </li>
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>Multi-frame DICOM images (single image) with the extension .dcm.</span>
                            </li>
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>3D DICOM images (provided in a zipped file).</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <p className="fw-semibold fs-5 text-dark mb-2">Output Image Format:</p>
                        <ul className="ps-3">
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>Single-frame 2D color and greyscale DICOM image → corresponding DICOM image with de-identified header.</span>
                            </li>
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>Multi-frame DICOM image (single image) → multi-frame DICOM image with de-identified header.</span>
                            </li>
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>3D DICOM image (zipped file) → 3D DICOM image with de-identified header.</span>
                            </li>
                        </ul>
                    </div>
                </div>

            )}

            {label === "NRRD to JPEG" && (
                <div className="container my-3 p-4 bg-white shadow rounded w-100%">
                    <h2 className="text-center mb-4 text-primary fw-bold display-6">
                        NRRD to JPEG
                    </h2>

                    <p className="text-center mb-3 fs-5 fw-semibold text-dark">
                        <strong>Purpose:</strong> 📊 Convert volumetric data to accessible visuals.
                    </p>

                    <ul className="ps-3 mb-4">
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Convert NRRD (Nearly Raw Raster Data) files into JPEG images for simplified viewing and analysis.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>A useful tool for research imaging, machine learning preprocessing, or quick visual validation.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Supports single and batch conversion.</span>
                        </li>
                    </ul>

                    <div className="mb-3">
                        <p className="fw-semibold fs-5 text-dark mb-2">Input Image Format:</p>
                        <ul className="ps-3">
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>3D NRRD image with the extension <code>.nrrd</code>.</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <p className="fw-semibold fs-5 text-dark mb-2">Output Image Format:</p>
                        <ul className="ps-3">
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>A ZIP file containing the JPEG files corresponding to each slice in the NRRD image.</span>
                            </li>
                        </ul>
                    </div>
                </div>

            )}

            {label === "VIDEO to JPEG" && (
                <div className="container my-3 p-4 bg-white shadow rounded w-100%">
                    <h2 className="text-center mb-4 text-primary fw-bold display-6">
                        Video to JPEG
                    </h2>

                    <p className="text-center mb-3 fs-5 fw-semibold text-dark">
                        <strong>Purpose:</strong> 🎞 Capture frames from videos with surgical precision.
                    </p>

                    <ul className="ps-3 mb-4">
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Extract frames from medical or training videos and convert them into JPEG stills.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Perfect for documentation, surgical case review, training material, or building labeled image datasets.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Supports single and batch conversion.</span>
                        </li>
                    </ul>

                    <div className="mb-3">
                        <p className="fw-semibold fs-5 text-dark mb-2">Input Video Format:</p>
                        <ul className="ps-3">
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>Video formats like .mp4, .avi, etc.</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <p className="fw-semibold fs-5 text-dark mb-2">Output Image Format:</p>
                        <ul className="ps-3">
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>A zipped file containing JPEG files corresponding to each frame in the video.</span>
                            </li>
                        </ul>
                    </div>
                </div>


            )}

            {label === "DICOM to VIDEO" && (
                <div className="container my-3 p-4 bg-white shadow rounded w-100%">
                    <h2 className="text-center mb-4 text-primary fw-bold display-6">
                        DICOM to Video
                    </h2>

                    <p className="text-center mb-3 fs-5 fw-semibold text-dark">
                        <strong>Purpose:</strong> 📂 Convert multi-frame and 3D DICOM files to video file.
                    </p>

                    <ul className="ps-3 mb-4">
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Supports multi-frame and 3D volumetric DICOM-to-video conversion with consistent formatting, resolution, and metadata handling.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Designed for easy visualization of 3D scans, compatibility, sharing, and reporting.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Enables AI pipeline development and enhances accessibility for educational and training use.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Useful for time-lapse or motion representation, compression and storage efficiency, and integration into clinical dashboards.</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Supports <strong>single</strong> and <strong>batch</strong> conversions.</span>
                        </li>
                    </ul>

                    <div className="mb-3">
                        <p className="fw-semibold fs-5 text-dark mb-2">Input Image Format:</p>
                        <ul className="ps-3">
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>Multi-frame DICOM image with extension <code>.dcm</code> (single file).</span>
                            </li>
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>3D DICOM image provided as a <strong>zipped file</strong>.</span>
                            </li>
                            <li className="mb-1 text-danger">
                                <strong style={{ fontSize: '1.2rem', color: 'red', marginRight: '0.5rem' }}>•</strong>
                                <span>Single-frame 2D DICOM images are not supported.</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <p className="fw-semibold fs-5 text-dark mb-2">Output Image Format:</p>
                        <ul className="ps-3">
                            <li className="mb-1">
                                <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                                <span>Video file with <code>.mp4</code> extension.</span>
                            </li>
                        </ul>
                    </div>
                </div>

            )}

            {label === "FILES to HDF5" && (
                <div className="container my-3 p-4 bg-white shadow rounded w-100%">
                    <h2 className="text-center mb-4 text-primary fw-bold display-6">
                        Files (CSV, TSV, XLSX AND JSON) to HDF5
                    </h2>

                    <p className="text-center mb-3 fs-5 fw-semibold text-dark">
                        <strong>Purpose:</strong> 📂 Convert one or multiple files (csv, tsv, xlsx and json) to single HDF5 file.
                    </p>

                    <ul className="ps-3 mb-4">
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>
                                Support for conversion of one or more csv, tsv, xlsx and json file to a single HDF5 file.
                            </span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>
                                Designed for faster read/write performance specially for larger datasets and reduces disk usage while maintaining access speed.
                            </span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>
                                Advantageous for storing train, validation, and test datasets in one .h5 file as groups/tables and for storing single file for multiple datasets.
                            </span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>
                                It is scalable for Big Data and ML workflows.
                            </span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>
                                Supports single and batch conversion of the input files in any combination of csv, tsv, xlsx and json files.
                            </span>
                        </li>
                    </ul>

                    <p className="text-dark fw-semibold mb-1">
                        <strong>Input File Format:</strong>
                    </p>
                    <ul className="ps-3 mb-4">
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Comma Separated Values (.csv)</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Tab-Separated Values (.tsv)</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Excel Open XML Spreadsheet (.xlsx)</span>
                        </li>
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>JavaScript Object Notation (.json)</span>
                        </li>
                    </ul>

                    <p className="text-dark fw-semibold mb-1">
                        <strong>Output File Format:</strong>
                    </p>
                    <ul className="ps-3">
                        <li className="mb-2">
                            <strong style={{ fontSize: '1.2rem', color: '#000', marginRight: '0.5rem' }}>•</strong>
                            <span>Single file with .h5 extension</span>
                        </li>
                    </ul>
                </div>

            )}
        </div>
    )
}

export default ConvertorDetails;