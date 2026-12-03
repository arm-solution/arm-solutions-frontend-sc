import React, {useState, useEffect} from 'react';
import './PaySlipInputForm.css';
import { useSelector, useDispatch } from 'react-redux';
import { postAdditionalEarnings } from '../../../store/features/additionalEarningsSlice';
import { postEarning } from '../../../store/features/earningSlice';
import { getLoggedInID } from '../../../customs/global/manageLocalStorage';
import FloatNotification from '../../float-notification/FloatNotification';
import { getAllDtrWithDateRange } from '../../../store/features/dtrSlice';
import { getEarningsByUserId } from '../../../store/features/earningSlice';
import { getOvertimeByUserId } from '../../../store/features/overtime.Slice';

const PaySlipInputForm = (props) => {

  const dispatch = useDispatch();

  const _getOtByUserIdVar = props._getOtByUserId || [];

  const [grossPay, setGrossPay] = useState(0);
  const [additionalPays, setAdditionalPays] = useState([]);
  const [deductions, setDeductions] = useState([]);
  const [cutOffTotalHours, setCutOffTotalHours] = useState(0);
  const [estimatedCutOffTotalHours, setEstimatedCutOffTotalHours] = useState(0)
  const [totalOvertime, setTotalOvertime] = useState(0)
  const [grossOtPay, setGrossOtPay] = useState(0)

  // const { userId } = useParams();

  const [ids, setIds] = useState([]);
  const [imageLinks, setImageLinks] = useState([]);

  const [notification, setNotification] = useState({
    message: 'Generating Cutoff Success',
    type: 'success'
  });

  const { postAdditionalEarningBool } = useSelector(state => state.additionalEarnings);


  const handleAddRow = (type) => {
    const newRow = { label: "", amount: "", earning_type: type };
  
    if (type === "additional") {
      if (additionalPays.length === 0) {
        setAdditionalPays([newRow]);
        return;
      }
  
      const lastRow = additionalPays[additionalPays.length - 1];
      if (!lastRow.label || !lastRow.amount) {
        alert("Please fill in the current additional pay row before adding a new one.");
        return;
      }
  
      setAdditionalPays([...additionalPays, newRow]);
  
    } else if (type === "deduction") {
      if (deductions.length === 0) {
        setDeductions([newRow]);
        return;
      }
  
      const lastRow = deductions[deductions.length - 1];
      if (!lastRow.label || !lastRow.amount) {
        alert("Please fill in the current deduction row before adding a new one.");
        return;
      }
  
      setDeductions([...deductions, newRow]);
    }
  };

  useEffect(() => {
    if(props.employee && props.employee?.salary > 0) {
      setGrossPay(props.employee?.salary || 0);
    }
  }, [props.employee])
  
  const handleChange = (index, field, value, type) => {
    const updater = type === "additional" ? [...additionalPays] : [...deductions];
    updater[index][field] = value;
    type === "additional" ? setAdditionalPays(updater) : setDeductions(updater);
  };

const calculateFinalPay = () => {
  const addTotal = additionalPays.reduce((sum, row) => sum + parseFloat(row.amount || 0), 0);

  const dedTotal = deductions.reduce((sum, row) => sum + parseFloat(row.amount || 0), 0);
  
  const gross = parseFloat(grossPay || 0);
  const otPay = parseFloat(grossOtPay || 0);
  return (gross + addTotal + otPay - dedTotal).toFixed(2);
};


  const removeRow = (index, type) => {
    const updated = type === "additional" ? [...additionalPays] : [...deductions];
    updated.splice(index, 1);
    type === "additional" ? setAdditionalPays(updated) : setDeductions(updated);
  };

  const closeNotification = () => {
    setNotification({
      message: '',
      type: ''
    });
  };

  const resetForms = () => {
    setGrossPay("");
    setAdditionalPays([]);
    setDeductions([]);

  }

  const handlePostEarnings = async (e) => {
    e.preventDefault();

    if (props.employee && props.dateRangeStatus.date_start && props.dateRangeStatus.date_end && ids.length > 0) {

        const addTotal = additionalPays.reduce((sum, row) => sum + parseFloat(row.amount || 0), 0);
        const dedTotal = deductions.reduce((sum, row) => sum + parseFloat(row.amount || 0), 0);
        
        const finalEarnings = {
            employee_id : props.employee?.id,
            date_from : props.dateRangeStatus.date_start,
            date_to : props.dateRangeStatus.date_end,
            generated_by : getLoggedInID() ? getLoggedInID() : 0,
            gross_pay : grossPay,
            total_additional_pay : addTotal,
            total_deduction : dedTotal,
            final_pay : calculateFinalPay(),
            date_created: new Date().toISOString().split('T')[0],
            total_overtime_hours: totalOvertime,
            total_gross_overtime: grossOtPay,
            overtime_rate: getOvertimeRate(),
            total_hours: cutOffTotalHours,
            total_estimated_hours: estimatedCutOffTotalHours
        }

        if(finalEarnings.final_pay > 0) {

          const { payload } = await dispatch(postEarning(finalEarnings));
  
          if(payload.success && payload?.lastid > 0) {
  
            // const { payload: updateDtrStatusRes } = await dispatch(updateMultipleDtrStatus({ status: 'approved', ids, imageLinks: imageLinks }))
            await dispatch(getEarningsByUserId(props.employee.id));
            
            // if(updateDtrStatusRes.success) {
            //   await dispatch(getEarningsByUserId(props.employee.id));
            //   if(props.employee) {
            //   }
            //   setIds([]);
            //   setImageLinks([]);
            // }
            
            const finalAdditionalEarnings = [
              ...additionalPays.map(({label, ...item}) => ({ ...item, earnings_id: payload?.lastid, title: label })),
              ...deductions.map(({label, ...item}) => ({ ...item, earnings_id: payload?.lastid, title: label })),
            ];
  
            await dispatch(postAdditionalEarnings(finalAdditionalEarnings)); 
            resetForms();
          }
        } else {
          setNotification({
            message: 'Cannot generate with negative final pay',
            type: 'error'
          })
        }

    }
  }

  const updateDateRangeStatus = ({ target: { name, value } }) => {
    props.setDateRangeStatus(prev => ({ ...prev, [name]: value }));
  };

const searchDtr = async () => {
  const newStatus = {
    ...props.dateRangeStatus,
    status: ['for approval', 'approved'],
  };

  const overtimeparams = {
    id: props.userId,
    status: 'approved',
    from: props.dateRangeStatus.date_start,
    to: props.dateRangeStatus.date_end
  }

  props.setDateRangeStatus(newStatus);

  await dispatch(getAllDtrWithDateRange({ 
    userId: props.userId, 
    dtrParams: newStatus 
  }));

  // get ot with user id, pagination and date range
  await dispatch(getOvertimeByUserId(overtimeparams))
};

useEffect(() => {
  // -------------------------
  // DTR computations
  // -------------------------
  if (props.dtrWithDateRange.length > 0) {
    const newIds = props.dtrWithDateRange.map(d => d.id)
    const newImages = props.dtrWithDateRange.map(d => d.image_link)

    setIds(prev => (
      JSON.stringify(prev) !== JSON.stringify(newIds) ? newIds : prev
    ))

    setImageLinks(prev => (
      JSON.stringify(prev) !== JSON.stringify(newImages) ? newImages : prev
    ))

    const baseGross =
      (props.employee?.salary || 0) * props.dtrWithDateRange.length

    setGrossPay(prev => (prev !== baseGross ? baseGross : prev))

    const sum = props.dtrWithDateRange.reduce(
      (acc, curr) => acc + (curr.total_hours || 0),
      0
    )

    const estimated = props.dtrWithDateRange.reduce(
      (acc, curr) => acc + (curr.is_full_shift || 0),
      0
    )

    setCutOffTotalHours(prev => (prev !== sum ? sum : prev))
    setEstimatedCutOffTotalHours(prev => (prev !== estimated ? estimated : prev))
  }

  // -------------------------
  // OT computations
  // -------------------------
  const otSum = _getOtByUserIdVar.reduce(
    (acc, curr) => acc + (curr.hrs_payable || 0),
    0
  )

  setTotalOvertime(prev => (prev !== otSum ? otSum : prev))

  const otPay = otSum * getOvertimeRate()
  setGrossOtPay(prev => (prev !== otPay ? otPay : prev))

}, [props.dtrWithDateRange, props.employee?.salary, _getOtByUserIdVar])




  // getting total overtime hrs
  const getOvertimeRate = () => {
    if (props.employee?.salary && props.employee?.salary > 0) {
      return (props.employee.salary / 8) * 1.25
    }
    return 0
  }


  const formatTwoDecimal = (num) => {
    return Number(num).toFixed(2);
  };
      

  return (
    <section className="payslip-builder" aria-labelledby="payslip-builder-title">
      <header className="payslip-builder-heading">
        <h2 id="payslip-builder-title">Payslip Generation Form</h2>
      </header>

      <form className="payslip-builder-form">
        <section className="payslip-panel payslip-period">
          <h3>Pay period</h3>
          <div className="payslip-date-fields">
            <label className="payslip-field">
              <span>From date</span>
              <input
                type="date"
                value={props.dateRangeStatus.date_start}
                name="date_start"
                onChange={updateDateRangeStatus}
              />
            </label>
            <label className="payslip-field">
              <span>To date</span>
              <input
                type="date"
                value={props.dateRangeStatus.date_end}
                name="date_end"
                onChange={updateDateRangeStatus}
              />
            </label>
            <button type="button" className="payslip-primary" onClick={searchDtr}>
              Search
            </button>
          </div>
        </section>

        <aside className="payslip-panel payslip-employee">
          <h3>Employee information</h3>
          <dl className="payslip-facts">
            <div className="payslip-employee-name">
              <dt>Name</dt>
              <dd>{`${props.employee?.firstname || ''} ${props.employee?.lastname || ''}` || '---'}</dd>
            </div>
            <div>
              <dt>Employee ID</dt>
              <dd>{props.employee?.employee_id || '---'}</dd>
            </div>
            <div>
              <dt>Department</dt>
              <dd>{props.employee?.department_details?.name || '---'}</dd>
            </div>
            <div>
              <dt>Daily salary</dt>
              <dd>{ props.employee?.salary || '---' }</dd>
            </div>
            <div>
              <dt>Overtime rate</dt>
              <dd>{ formatTwoDecimal(getOvertimeRate()) }</dd>
            </div>
            <div>
              <dt>Overtime hours</dt>
              <dd>{ totalOvertime || '---' }</dd>
            </div>
            <div>
              <dt>Recorded hours</dt>
              <dd>{ formatTwoDecimal(cutOffTotalHours) || '---' }</dd>
            </div>
            <div>
              <dt>System-estimated hours</dt>
              <dd>{ formatTwoDecimal(estimatedCutOffTotalHours) || '---' }</dd>
            </div>
          </dl>
        </aside>

        <section className="payslip-panel payslip-amounts">
          <h3>Pay amounts</h3>
          <div className="payslip-amount-fields">
            <label className="payslip-field">
              <span>Base gross pay</span>
              <span className="payslip-currency">
                <span aria-hidden="true">₱</span>
                <input
                  type="number"
                  value={formatTwoDecimal(grossPay)}
                  onChange={(e) => setGrossPay(e.target.value)}
                  min="0"
                  step="0.01"
                />
              </span>
            </label>
            <label className="payslip-field">
              <span>Overtime pay</span>
              <span className="payslip-currency">
                <span aria-hidden="true">₱</span>
                <input
                  type="number"
                  value={formatTwoDecimal(grossOtPay)}
                  onChange={(e) => setGrossOtPay(e.target.value)}
                  min="0"
                  step="0.01"
                />
              </span>
            </label>
          </div>
        </section>

        <div className="payslip-adjustments">
          <section className="payslip-panel payslip-adjustment">
            <div className="payslip-panel-heading">
              <h3>Additional earnings</h3>
              <button type="button" className="payslip-secondary" onClick={() => handleAddRow("additional")}>
                + Add Earning
              </button>
            </div>
            <div className="payslip-adjustment-rows">
              {additionalPays.map((item, idx) => (
                <div className="payslip-adjustment-row" key={`add-${idx}`}>
                  <label className="payslip-field">
                    <span>Description</span>
                    <input
                      type="text"
                      placeholder="e.g., Overtime, Bonus"
                      value={item.label}
                      onChange={(e) => handleChange(idx, "label", e.target.value, "additional")}
                    />
                  </label>
                  <label className="payslip-field">
                    <span>Amount</span>
                    <span className="payslip-currency">
                      <span aria-hidden="true">₱</span>
                      <input
                        type="number"
                        placeholder="0.00"
                        value={item.amount}
                        onChange={(e) => handleChange(idx, "amount", e.target.value, "additional")}
                        min="0"
                        step="0.01"
                      />
                    </span>
                  </label>
                  <button type="button" className="payslip-remove" onClick={() => removeRow(idx, "additional")}>
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="payslip-panel payslip-adjustment">
            <div className="payslip-panel-heading">
              <h3>Deductions</h3>
              <button type="button" className="payslip-secondary" onClick={() => handleAddRow("deduction")}>
                + Add Deduction
              </button>
            </div>
            <div className="payslip-adjustment-rows">
              {deductions.map((item, idx) => (
                <div className="payslip-adjustment-row" key={`ded-${idx}`}>
                  <label className="payslip-field">
                    <span>Description</span>
                    <input
                      type="text"
                      placeholder="e.g., Tax, Insurance"
                      value={item.label}
                      onChange={(e) => handleChange(idx, "label", e.target.value, "deduction")}
                    />
                  </label>
                  <label className="payslip-field">
                    <span>Amount</span>
                    <span className="payslip-currency">
                      <span aria-hidden="true">₱</span>
                      <input
                        type="number"
                        placeholder="0.00"
                        value={item.amount}
                        onChange={(e) => handleChange(idx, "amount", e.target.value, "deduction")}
                        min="0"
                        step="0.01"
                      />
                    </span>
                  </label>
                  <button type="button" className="payslip-remove" onClick={() => removeRow(idx, "deduction")}>
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>

        <footer className="payslip-summary">
          <label className="payslip-field">
            <span>Net pay</span>
            <span className="payslip-currency">
              <span aria-hidden="true">₱</span>
              <input type="text" value={calculateFinalPay()} readOnly />
            </span>
          </label>
          <button type="button" className="payslip-primary" onClick={(e) => handlePostEarnings(e)}>
            Generate Payslip
          </button>
        </footer>
      </form>

      {postAdditionalEarningBool && (
        <FloatNotification
          message={notification.message}
          type={notification.type}
          onClose={closeNotification}
        />
      )}
    </section>
  )
}

export default PaySlipInputForm
