export const terms = {
 title: 'Terms of Service',
 updated: 'June 10, 2026',
 intro: [
  'This contract applies to the artist, hereafter referred to as the Seller, and the person or institution purchasing from the Seller, hereafter referred to as the Customer. The commissioned work of art will be referred to as the Product.',
  'By ordering a Product from the Seller, the Customer agrees to the following terms and conditions.'
 ],
 sections: [
  {
   id: 'ordering',
   title: 'Ordering and Payment',
   items: [
    { n: 1, text: 'Commission requests are reviewed before acceptance. The Seller reserves the right to decline any request.' },
    { n: 2, text: 'If the request is accepted, the Customer will receive a proposal through VGen with the final price, scope, and estimated timing.' },
    { n: 3, text: 'Work on the Product will not begin until the proposal has been accepted and payment has been completed through VGen.' },
    { n: 4, text: 'Payments, invoices, platform fees, and currency conversion are handled through VGen’s payment system.' },
    { n: 5, text: 'Any changes to the agreed commission scope may require a new proposal, add-on, or additional agreement before work continues.' }
   ]
  },
  {
   id: 'delivery',
   title: 'Product Delivery',
   groups: [
    {
     heading: 'Digital Delivery',
     items: [
      { n: 6, text: 'The Product will be delivered digitally through VGen or another agreed upon digital method.' }
     ]
    },
    {
     heading: 'Alternative Delivery Methods',
     items: [
      { n: 7, text: 'Any other method of delivery, either digital or physical, must be mutually agreed upon before work begins.' }
     ]
    },
    {
     heading: 'Customer Responsibility',
     items: [
      { n: 8, text: 'It is the Customer’s responsibility to provide accurate contact information, references, and any details needed to complete the commission.' },
      { n: 9, text: 'After delivery of the Product, it is the Customer’s responsibility to store it properly. Loss of the Product due to negligence will not be reimbursed by the Seller. The Seller cannot guarantee that the original copy of the Product will still be available if the Customer loses their files.' }
     ]
    }
   ]
  },
  {
   id: 'revisions',
   title: 'Revisions',
   groups: [
    {
     heading: 'Sketching Phase',
     items: [
      { n: 10, text: 'The Customer has the right to three complete revisions during the sketching phase unless otherwise stated in the commission listing.' }
     ]
    },
    {
     heading: 'Post Completion Edits',
     items: [
      { n: 11, text: 'The Customer has the right to a reasonable number of minor edits after completion, such as changing an eye color or fixing a small detail.' },
      { n: 12, text: 'Major changes requested after approval may require an additional agreement before work continues.' }
     ]
    }
   ]
  },
  {
   id: 'refunds',
   title: 'Refund Policy',
   items: [
    { n: 13, text: 'Refunds and cancellations are handled according to VGen’s platform policies.' },
    { n: 14, text: 'Before work begins, the Customer may request cancellation through VGen.' },
    { n: 15, text: 'After work begins, refunds may depend on the progress already completed and the platform’s rules.' },
    { n: 16, text: 'After the initial draft or sketch has been approved, refunds may no longer be available unless otherwise agreed.' },
    { n: 17, text: 'If the Seller cancels the commission, the refund will be handled through VGen.' }
   ]
  },
  {
   id: 'timing',
   title: 'Estimated Completion Time',
   paragraphs: [
    'The time required to complete a commission varies based on complexity, current workload, and personal circumstances. Listed turnaround times are estimates unless a guaranteed delivery date has been agreed upon through VGen.',
    'The Seller will keep the Customer informed of any major changes or delays during the commission process.'
   ]
  },
  {
   id: 'copyright',
   title: 'Copyright and Usage Policy',
   groups: [
    {
     heading: 'Personal Use',
     items: [
      { n: 18, text: 'Commissions are for personal use only unless explicitly agreed otherwise.' },
      { n: 19, text: 'The Customer may use the artwork for personal display, social media profiles, icons, character pages, and personal websites, provided proper credit is given.' }
     ]
    },
    {
     heading: 'Commercial Use',
     items: [
      { n: 20, text: 'If the Customer wishes to use the commission for commercial purposes, such as merchandise, logos, branding, monetized content, promotional use, or resale, they must purchase the appropriate commercial rights.' }
     ]
    },
    {
     heading: 'Prohibited Uses',
     items: [
      { n: 21, text: 'The Customer may not reproduce, distribute, or sell the artwork without prior written consent.' },
      { n: 22, text: 'The Customer may not heavily alter the artwork without permission.' },
      { n: 23, text: 'The Customer may not use the artwork in any blockchain related technology, including NFTs.' },
      { n: 24, text: 'The Customer may not use the artwork in any AI training datasets, AI generation tools, or related technologies.' }
     ]
    },
    {
     heading: 'Artist’s Rights',
     items: [
      { n: 25, text: 'The Seller retains the right to display the commissioned artwork in their portfolio, social media, websites, and commission examples unless privacy has been agreed upon.' }
     ]
    }
   ]
  },
  {
   id: 'cancellations',
   title: 'Cancellations',
   groups: [
    {
     heading: 'Seller’s Right to Cancel',
     items: [
      { n: 26, text: 'The Seller reserves the right to refuse or cancel any order at any time.' }
     ]
    },
    {
     heading: 'Disrespectful Behavior',
     items: [
      { n: 27, text: 'Disrespectful, abusive, or inappropriate behavior toward the Seller may result in cancellation of the order.' }
     ]
    }
   ]
  },
  {
   id: 'agreement',
   title: 'Agreement',
   paragraphs: [
    'By commissioning the Seller, the Customer agrees to all the terms outlined in this document. Any significant changes to these terms will be communicated and agreed upon before proceeding.'
   ]
  }
 ]
} as const
