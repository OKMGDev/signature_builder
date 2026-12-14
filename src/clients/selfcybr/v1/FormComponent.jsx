import React from 'react';
import './FormComponent.scss';

import SignaturePreview from './SignaturePreview';
import COMPANY from './constants/companyData';
import { FORM_LOGO } from './constants/assets';
import { formatMobile } from './utils/signatureUtils';

export default class FormComponent extends React.Component {
  state = {
    name: '',
    job: '',
    email: '',
    mobile: '',
    linkedIn: '',
    bookingLink: '',
    flexibleHours: COMPANY.flexibleHours,
    tooltip: '',
    toolinfo: 'click to copy signature!'
  };

  updateField = (field) => (event) => {
    let value = event.target.value;
    if (field === 'mobile') value = formatMobile(value);
    this.setState({ [field]: value });
  };

  renderField = (label, field, placeholder, type = 'text', extra = {}) => (
    <fieldset>
      <label htmlFor={`selfcybr-${field}`}>{label}</label>
      <input
        id={`selfcybr-${field}`}
        type={type}
        value={this.state[field]}
        onChange={this.updateField(field)}
        placeholder={placeholder}
        {...extra}
      />
    </fieldset>
  );

  render() {
    const {
      name,
      job,
      email,
      mobile,
      linkedIn,
      bookingLink,
      flexibleHours,
      tooltip,
      toolinfo
    } = this.state;

    return (
      <div className="wrapper selfcybr-wrapper">
        <h1 className="selfcybr-heading">
          <img src={FORM_LOGO} alt="SelfCybr" />
          <span>Email signature generator</span>
        </h1>

        <div className="welcome-text">
          <p>Welcome to your custom signature generator, designed and hosted by OKMG.</p>
          <p>
            Enter your name, mobile, LinkedIn, and booking link. You can also edit the
            flexible-hours note — phone, website, and company details are added automatically.
          </p>
          <p>For any support enquiries, please contact web@okmg.com.au — thank you!</p>
        </div>

        <div className="signature-section-wrapper">
          <form>
            {this.renderField('Name', 'name', 'Shaun Barnett')}
            {this.renderField('Job title', 'job', 'Co-Founder & Managing Director')}
            {this.renderField('Email', 'email', 'shaun@selfcybr.com', 'email', {
              autoComplete: 'email'
            })}
            {this.renderField('Mobile (optional)', 'mobile', '0410 418 555', 'text', {
              inputMode: 'tel',
              autoComplete: 'tel'
            })}
            {this.renderField(
              'LinkedIn profile (optional)',
              'linkedIn',
              'https://www.linkedin.com/in/your-profile',
              'url',
              { autoComplete: 'url' }
            )}
            {this.renderField(
              'Booking link',
              'bookingLink',
              'https://calendly.com/your-link',
              'url',
              { autoComplete: 'url' }
            )}
            <fieldset>
              <label htmlFor="selfcybr-flexibleHours">Flexible hours note</label>
              <textarea
                id="selfcybr-flexibleHours"
                value={flexibleHours}
                onChange={this.updateField('flexibleHours')}
                rows={4}
              />
            </fieldset>
          </form>

          <SignaturePreview
            name={name}
            job={job}
            email={email}
            mobile={mobile}
            linkedIn={linkedIn}
            bookingLink={bookingLink}
            flexibleHours={flexibleHours}
            tooltip={tooltip}
            toolinfo={toolinfo}
            onCopy={() => this.setState({ tooltip: 'copied', toolinfo: 'copied!' })}
          />
        </div>
      </div>
    );
  }
}
