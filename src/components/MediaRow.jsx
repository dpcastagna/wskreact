import PropTypes from 'prop-types';
import {Link} from 'react-router';
import {useUserContext} from '../hooks/contextHooks';
import {FaRegTrashAlt, FaPencilAlt} from 'react-icons/fa';
import {useMedia} from '../hooks/apiHooks';
import {useNavigate} from 'react-router';

const MediaRow = ({item, setItem}) => {
  const {user} = useUserContext();

  const {deleteMedia} = useMedia(false);
  const navigate = useNavigate();

  const isOwner = Number(user?.user_id) === Number(item.user_id);
  const isAdmin = user?.role === 'admin';
  const canManage = Boolean(user) && (isOwner || isAdmin);

  const handleDelete = async (event) => {
    event.stopPropagation();
    console.log('POISTETAAN!');

    if (!window.confirm('Poistetaanko media?')) return;

    try {
      const token = localStorage.getItem('token');
      await deleteMedia(item.media_id, token);
      navigate(0);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <tr>
      <td>
        <img src={item.thumbnail} alt={item.title} />
      </td>
      <td>{item.title}</td>
      <td>{item.description}</td>
      <td>{item.username}</td>
      <td>{new Date(item.created_at).toLocaleString('fi-FI')}</td>
      <td>{item.filesize}</td>
      <td>{item.media_type}</td>
      <td>
        {canManage && (
          <div className="flex items-center gap-2">
            <Link
              to="/modify"
              state={{item}}
              title="Modify"
              className="flex h-9 w-9 items-center justify-center
               rounded-full bg-amber-100 text-amber-600
               shadow-sm transition-all duration-200
               hover:scale-110 hover:bg-amber-200
               hover:shadow-md"
              //onClick={() => console.log('modify', item)}
            >
              <FaPencilAlt size={14} />
            </Link>
            <button
              className="flex h-9 w-9 items-center justify-center
               rounded-full bg-rose-100 text-rose-600
               shadow-sm transition-all duration-200
               hover:scale-110 hover:bg-rose-200
               hover:shadow-md"
              onClick={handleDelete}
            >
              <FaRegTrashAlt size={14} />
            </button>
          </div>
        )}
        <Link to="/single" state={item}>
          Display
        </Link>
      </td>
    </tr>
  );
};

export default MediaRow;

MediaRow.propTypes = {
  item: PropTypes.object.isRequired,
};
