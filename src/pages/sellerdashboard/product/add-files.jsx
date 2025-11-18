import BackButton from '../../../components/ui/BackButton';
import Fileinput from '../../../components/ui/Fileinput';
import Card from '../../../components/ui/Card';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { deleteProductFile, getProductFiles, insertProductFiles } from '../../../constant/apiRoutes';
import { useSelector } from 'react-redux';
import { Icon } from '@iconify/react';
import { handleError } from '@/utils/function';
import DashboardLoader from '../../../components/DashboardLoader';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';

const AddFiles = () => {
  const navigate = useNavigate();
  const alertOptions = new AlertOptions();
  const { token } = useSelector((state) => state.auth);
  const [files, setFiles] = useState([]);
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmiting] = useState(false);
  const { url } = useParams();

  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.post(getProductFiles, { slug: url }, { headers: { Authorization: token }, signal: controller.signal });
        if (data.error === false) {
          if (data.files) {
            const parsedData = data.files;
            setImages(parsedData.filter((item) => item !== null));
          }
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };
    getData();
    return () => controller.abort();
  }, [token, url]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsSubmiting(true);
      const { data } = await axios.post(
        insertProductFiles,
        { slug: url, files: files },
        {
          headers: {
            Authorization: token,
            'Content-Type': 'multipart/form-data',
          },
        },
      );
      if (data.error === false) {
        Swal.fire(alertOptions.success(data.message));
        navigate(-1);
      }
    } catch (error) {
      handleError(error);
    } finally {
      setIsSubmiting(false);
    }
  };

  const handleFilesChange = (e) => {
    const { files } = e.target;
    setFiles(Array.from(files));
  };

  const handleDelete = async (e, name) => {
    e.preventDefault();
    try {
      setImages((prev) => prev.filter((item) => item !== name));
      const { data } = await axios.post(deleteProductFile, { slug: url, name }, { headers: { Authorization: token } });
      if (data.error === false) {
        Swal.fire(alertOptions.success(data.message));
      }
    } catch (error) {
      handleError(error);
    }
  };

  function deleteUploadFile(e, filename) {
    setFiles((prev) => prev.filter((item) => item.name !== filename));
  }

  return (
    <>
      {isLoading ? (
        <DashboardLoader />
      ) : (
        <Card bodyClass="p-4 md:px-6" title={'Files'} headerslot={<BackButton />}>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-12">
                <Fileinput
                  name={'images'}
                  onChange={handleFilesChange}
                  multiple={true}
                  selectedFiles={files}
                  placeholder="Choose Multiple Image Files"
                  label="Files"
                  accept="image/*"
                />

                {files.length > 0 && (
                  <div className="flex flex-wrap gap-4 ">
                    {files?.map((file, index) => (
                      <div className="w-[200px] h-[200px] mt-6 relative" key={index}>
                        <button
                          type="button"
                          className="h-8 w-7 absolute bg-red-500 right-4 top-4 rounded-lg flex justify-center items-center"
                          onClick={(e) => deleteUploadFile(e, file.name)}
                        >
                          <Icon icon={'gg:trash'} color="white" />
                        </button>

                        <img src={URL.createObjectURL(file)} className="w-full  h-full block rounded object-contain border p-2  border-slate-200" alt={''} />
                      </div>
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap gap-4">
                  {images.map((item) => (
                    <div className="w-[200px] h-[200px] mt-6 relative" key={item}>
                      <button
                        type="button"
                        className="h-8 w-7 absolute bg-red-500 right-4 top-4 rounded-lg flex justify-center items-center"
                        onClick={(e) => handleDelete(e, item)}
                      >
                        <Icon icon={'gg:trash'} color="white" />
                      </button>
                      <img src={item} className="w-full  h-full block rounded object-contain border p-2  border-slate-200" alt={'Product Files'} key={item} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <button className="btn btn-primary py-2" type="submit" disabled={isSubmitting}>
                Submit
              </button>
            </div>
          </form>
        </Card>
      )}
    </>
  );
};

export default AddFiles;
