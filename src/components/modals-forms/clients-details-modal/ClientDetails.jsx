import React from 'react';
import { FiUser } from 'react-icons/fi';
import './ClientDetails.css';
import { errorDialog, successDialog } from '../../../customs/global/alertDialog';
import { useDispatch } from 'react-redux';
import { addNewClient, updateClient, getAllCleints } from '../../../store/features/clientsSlice';
import { unwrapResult } from '@reduxjs/toolkit';
const ClientDetails = ({ modalRef, selectedClient, setSelectedClient }) => {
  const dispatch = useDispatch();

  const handleInputChange = (e) => {
    setSelectedClient({
      ...selectedClient,
      [e.target.name]: e.target.value,
    });
  };


    const saveUpdateClient = async () => {
        if (
            selectedClient.name === '' ||
            selectedClient.address === '' ||
            selectedClient.email === '' ||
            selectedClient.contact_number === ''
        ) {
            errorDialog('All fields are required');
            return;
        }
    
        try {
            let actionResult;
    
            if (selectedClient.id) {
                actionResult = await dispatch(updateClient(selectedClient));
            } else {
                actionResult = await dispatch(addNewClient(selectedClient));
            }
    
            // Ensure the dispatched action is resolved and check the result
            const result = unwrapResult(actionResult);
    
            if (result.success) {
                successDialog(selectedClient.id ? 'Client Updated Successfully' : 'New Client Added');
                dispatch(getAllCleints());
            } else {
                errorDialog(selectedClient.id ? 'Failed to Update Client' : 'Failed to Add Client');
            }
        } catch (error) {
            errorDialog('An unexpected error occurred');
        }
    };

  return (
    <>
      <div
        className="modal fade client-details-modal"
        ref={modalRef}
        tabIndex="-1"
        aria-labelledby="client-details-title"
      >
        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
          <div className="modal-content">
            <div className="modal-header">
              <div className="client-details-heading">
                <span className="client-details-icon" aria-hidden="true"><FiUser /></span>
                <h2 className="modal-title" id="client-details-title">
                  {selectedClient?.id ? 'Client Details' : 'Add Client'}
                </h2>
              </div>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <div className="client-details-field client-details-field-wide">
                <label htmlFor="client-details-name">Client Name</label>
                <input
                  id="client-details-name"
                  type="text"
                  name="name"
                  value={selectedClient?.name}
                  className="form-control"
                  onChange={(e) => handleInputChange(e)}
                />
              </div>
              <div className="client-details-field client-details-field-wide">
                <label htmlFor="client-details-address">Address</label>
                <input
                  id="client-details-address"
                  type="text"
                  name="address"
                  value={selectedClient?.address}
                  className="form-control"
                  onChange={(e) => handleInputChange(e)}
                />
              </div>
              <div className="client-details-field">
                <label htmlFor="client-details-contact">Contact Number</label>
                <input
                  id="client-details-contact"
                  type="number"
                  name="contact_number"
                  value={selectedClient?.contact_number}
                  className="form-control"
                  onChange={(e) => handleInputChange(e)}
                />
              </div>
              <div className="client-details-field">
                <label htmlFor="client-details-email">Email Address</label>
                <input
                  id="client-details-email"
                  type="text"
                  name="email"
                  value={selectedClient?.email}
                  className="form-control"
                  onChange={(e) => handleInputChange(e)}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-outline-secondary" data-bs-dismiss="modal">
                Cancel
              </button>
              <button type="button" className="btn btn-primary" onClick={saveUpdateClient}>
                {selectedClient?.id ? 'Save Changes' : 'Add Client'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ClientDetails;
