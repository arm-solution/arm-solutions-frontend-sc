import React from 'react'
import './QuotationFormInputs.css';
import { FiFileText } from 'react-icons/fi';
import { formatDateReadable } from '../../../customs/global/manageDates';
import { getLoggedInFullname } from '../../../customs/global/manageLocalStorage';

const QuotationFormsInputs = (props) => {

  const { quotation, setQuotation } = props.quotation;
  const currentDate = new Date();

  const handleQoutationInput = (event) => {
    const { name, value } = event.target;

    setQuotation(prevState => ({
        ...prevState,
        [name]: value
    }));
  };

  return (
    <>
      <header className="quotation-heading">
        <div className="quotation-heading-title">
          <span className="quotation-heading-icon" aria-hidden="true"><FiFileText /></span>
          <h2>Create Quotation</h2>
        </div>
        {quotation.client_id > 0 && (
          <button className="quotation-button quotation-button-secondary" onClick={props.handleClearForm}>
            <i className="lni lni-plus" aria-hidden="true"></i> New
          </button>
        )}
      </header>

      <div className="quotation-card quotation-details">
        <div className="quotation-fields">
          <div className="quotation-field">
            <label htmlFor="quotation-client">Client</label>
            <select
              id="quotation-client"
              className="form-select"
              name="client_id"
              onChange={handleQoutationInput}
              value={quotation.client_id}
            >
              <option value="0" disabled>Select Client</option>
              {Array.isArray(props.clientData) && props.clientData.length > 0 ? (
                props.clientData.map((client) => (
                  <option key={client.id} value={client.id}>
                    {client.name}
                  </option>
                ))
              ) : (
                <option disabled>No clients available</option>
              )}
            </select>
          </div>

          <div className="quotation-field">
            <label htmlFor="quotation-contact">Contact Person</label>
            <input
              id="quotation-contact"
              type="text"
              className="form-control"
              name="contact_person"
              onChange={handleQoutationInput}
              value={quotation.contact_person}
            />
          </div>

          <div className="quotation-field quotation-field-wide">
            <label htmlFor="subject">Subject / Title</label>
            <textarea
              className="form-control"
              id="subject"
              name="description"
              onChange={handleQoutationInput}
              rows="3"
              value={quotation.description}
            />
          </div>
        </div>

        <dl className="quotation-metadata">
          <div>
            <dt>Date</dt>
            <dd>{props.proposalEdit ? formatDateReadable(props.proposalEdit.date_created) : currentDate.toDateString()}</dd>
          </div>
          <div>
            <dt>Prepared By</dt>
            <dd>{props.creator.fullname ? props.creator.fullname : getLoggedInFullname()}</dd>
          </div>
        </dl>
      </div>
    </>
  )
}

export default QuotationFormsInputs
