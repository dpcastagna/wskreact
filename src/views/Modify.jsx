import useForm from '../hooks/formHooks';
import {useNavigate, useLocation} from 'react-router';
import {useMedia} from '../hooks/apiHooks';

const Modify = () => {
  const {state} = useLocation();
  const {item} = state;

  const {modifyMedia} = useMedia(false);
  const navigate = useNavigate();

  const initValues = {
    title: item.title,
    description: item.description,
  };

  const doModify = async (formData) => {
    const token = localStorage.getItem('token');
    await modifyMedia(item.media_id, formData, token);
    navigate('/');
  };

  const {handleSubmit, handleInputChange, inputs} = useForm(
    doModify,
    initValues,
  );

  return (
    <>
      <h1>Modify</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            name="title"
            type="text"
            id="title"
            onChange={handleInputChange}
            value={inputs.title}
          />
        </div>
        <div>
          <label htmlFor="description">Description</label>
          <textarea
            name="description"
            rows={5}
            id="description"
            onChange={handleInputChange}
            value={inputs.description}
          ></textarea>
        </div>
        <button type="submit" disabled={inputs.title.length > 3 ? false : true}>
          Modify
        </button>
      </form>
    </>
  );
};

export default Modify;
