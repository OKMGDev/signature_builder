import React from 'react';
import './FormComponent.scss';

import SignaturePreview from './SignaturePreview';
import COMPANY from './constants/companyData';
import { FORM_LOGO } from './constants/assets';
import { formatLandline, formatMobile } from './utils/signatureUtils';

export default class FormComponent extends React.Component {
  state = {
    name: '',
    job: '',
    phone: COMPANY.phone,
    mobile: '',
    email: '',
    tooltip: '',
    toolinfo: 'click to copy signature!'
  };

  updateField = (field) => (event) => {
    let value = event.target.value;
    if (field === 'phone') value = formatLandline(value);
    if (field === 'mobile') value = formatMobile(value);
    this.setState({ [field]: value });
  };

  renderField = (label, field, placeholder, type = 'text', extra = {}) => (
    <fieldset>
      <label htmlFor={`goon-tycoons-${field}`}>{label}</label>
      <input
        id={`goon-tycoons-${field}`}
        type={type}
        value={this.state[field]}
        onChange={this.updateField(field)}
        placeholder={placeholder}
        {...extra}
      />
    </fieldset>
  );

  render() {
    const { name, job, phone, mobile, email, tooltip, toolinfo } = this.state;

    return (
      <div className="wrapper goon-tycoons-wrapper">
        <h1 className="goon-tycoons-heading">
          <img src={FORM_LOGO} alt="Goon Tycoons" />
          <span>Email signature generator</span>
        </h1>

        <div className="welcome-text">
          <p>Welcome to your custom signature generator, designed and hosted by OKMG.</p>
          <p>
            Enter your name, title, phone numbers, and email. Company addresses and the
            confidentiality note are added automatically.
          </p>
          <p>For any support enquiries, please contact web@okmg.com.au — thank you!</p>
        </div>

        <div className="signature-section-wrapper">
          <form>
            {this.renderField('Name', 'name', 'Mark Fogarty')}
            {this.renderField('Job title', 'job', 'Director')}
            {this.renderField('Telephone', 'phone', COMPANY.phone, 'text', {
              inputMode: 'tel',
              autoComplete: 'tel'
            })}
            {this.renderField('Mobile', 'mobile', '0412 141 642', 'text', {
              inputMode: 'tel',
              autoComplete: 'tel'
            })}
            {this.renderField('Email', 'email', 'mark@goontycoons.com.au', 'email', {
              autoComplete: 'email'
            })}
          </form>

          <SignaturePreview
            name={name}
            job={job}
            phone={phone}
            mobile={mobile}
            email={email}
            tooltip={tooltip}
            toolinfo={toolinfo}
            onCopy={() => this.setState({ tooltip: 'copied', toolinfo: 'copied!' })}
          />
        </div>
      </div>
    );
  }
}
