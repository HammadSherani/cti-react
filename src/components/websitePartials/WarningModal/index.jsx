import Modal from "../../ui/Modal";
import PropTypes from "prop-types";

const WarningModal = ({ active, handleClose, text ,confrimFunc}) => {
  return (
    <Modal
      title="Warning"
      label=""
      labelClass="btn-outline-dark"
      activeModal={active}
      onClose={handleClose}
      themeClass="bg-danger-500"
      centered={true}
      noFade={false}
      footerContent={
        <div className="flex justify-end gap-2">
          <button className="btn btn-primary py-2 px-2" onClick={handleClose}>cancel</button>
          <button className="btn btn-danger py-2 px-2" onClick={confrimFunc}>Confirm</button>
        </div>
      }
    >
      <p className="text-sm">{text}</p>
    </Modal>
  );
};

export default WarningModal;
WarningModal.propTypes = {
  active: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  text: PropTypes.string.isRequired,
  confrimFunc:PropTypes.bool.isRequired,
};
