// Site-wide settings.
//
// Visitor details (name, email, organisation) from the library, the assistant and
// "Request a discussion" are delivered by Web3Forms (https://web3forms.com) to the
// email address the access key was created with. The key is public by design;
// it only allows sending to that inbox. Override it with VITE_WEB3FORMS_KEY if needed.

export const config = {
  email: 'harisaamir20@gmail.com',
  web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY || 'f88c04ff-aa3a-4ff8-9fcc-94fea6e0e182',
}

export const mailto = (subject, body = '') =>
  `mailto:${config.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

export const enquiryMail = () =>
  mailto(
    'Microsoft Copilot training',
    'Hello Haris,\n\nWe would like to talk about Copilot training for our team.\n\nOrganisation:\nNumber of people:\nWhat we hope to achieve:\n\nRegards,\n',
  )
