import { Fragment } from 'react';
import { tinaField } from '../tina/editable';

export default function SponsorshipContacts({ contacts, label }) {
  const sponsorship = contacts?.sponsorship ?? [];
  if (sponsorship.length === 0) return null;

  return (
    <>
      {label}{' '}
      {sponsorship.map((contact, index) => (
        <Fragment key={index}>
          {index > 0 && ' & '}
          <span data-tina-field={tinaField(contact, 'name')}>{contact.name}</span>
        </Fragment>
      ))}
      <br />
      {sponsorship.map((contact, index) => (
        <Fragment key={index}>
          {index > 0 && ' · '}
          <a data-tina-field={tinaField(contact, 'email')} href={`mailto:${contact.email}`}>{contact.email}</a>
        </Fragment>
      ))}
    </>
  );
}
