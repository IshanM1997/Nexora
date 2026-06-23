import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export type FieldType = 'text' | 'email' | 'number' | 'textarea' | 'select' | 'radio' | 'checkbox';

export interface FieldOption { label: string; value: string; }

export interface FormFieldConfig {
  key:         string;
  type:        FieldType;
  label:       string;
  placeholder?: string;
  required?:   boolean;
  minLength?:  number;
  maxLength?:  number;
  min?:        number;
  max?:        number;
  options?:    FieldOption[];
  showIf?:     { field: string; value: string };  // Conditional logic
  hint?:       string;
}

export interface FormConfig {
  id:     string;
  title:  string;
  fields: FormFieldConfig[];
}

const FORMS: FormConfig[] = [
  {
    id: 'job-application',
    title: 'Job Application Form',
    fields: [
      { key:'firstName', type:'text',     label:'First Name',   required:true, minLength:2, placeholder:'John' },
      { key:'lastName',  type:'text',     label:'Last Name',    required:true, minLength:2, placeholder:'Doe'  },
      { key:'email',     type:'email',    label:'Email Address',required:true, placeholder:'john@example.com' },
      { key:'phone',     type:'text',     label:'Phone Number', placeholder:'+1 555 0100' },
      { key:'position',  type:'select',   label:'Position Applied For', required:true,
        options:[
          { label:'Frontend Developer',  value:'frontend'  },
          { label:'Backend Developer',   value:'backend'   },
          { label:'Full Stack Developer',value:'fullstack' },
          { label:'UX Designer',         value:'ux'        },
        ]
      },
      { key:'experience', type:'radio', label:'Years of Experience', required:true,
        options:[
          { label:'0–2 years',   value:'junior' },
          { label:'3–5 years',   value:'mid'    },
          { label:'6+ years',    value:'senior' },
        ]
      },
      { key:'portfolioUrl', type:'text', label:'Portfolio URL', placeholder:'https://', showIf:{ field:'position', value:'frontend' } },
      { key:'designTool',   type:'select', label:'Primary Design Tool', showIf:{ field:'position', value:'ux' },
        options:[
          { label:'Figma',     value:'figma'    },
          { label:'Sketch',    value:'sketch'   },
          { label:'Adobe XD',  value:'adobexd'  },
        ]
      },
      { key:'remote',       type:'checkbox', label:'Open to remote work', hint:'Check if you are willing to work fully remote.' },
      { key:'coverLetter',  type:'textarea',  label:'Cover Letter', placeholder:'Tell us why you are a great fit…', maxLength:1000 },
    ]
  },
  {
    id: 'contact-us',
    title: 'Contact Us',
    fields: [
      { key:'name',    type:'text',     label:'Full Name', required:true  },
      { key:'email',   type:'email',    label:'Email',     required:true  },
      { key:'subject', type:'select',   label:'Subject',   required:true,
        options:[
          { label:'General Enquiry', value:'general' },
          { label:'Support',         value:'support' },
          { label:'Billing',         value:'billing' },
          { label:'Partnership',     value:'partner' },
        ]
      },
      { key:'orderId',  type:'text', label:'Order ID', showIf:{ field:'subject', value:'billing' }, placeholder:'ORD-12345' },
      { key:'message',  type:'textarea', label:'Message', required:true, minLength:10, placeholder:'How can we help you?' },
    ]
  },
];

@Injectable({ providedIn: 'root' })
export class FormConfigService {
  getAll(): Observable<FormConfig[]>               { return of(FORMS); }
  getById(id: string): Observable<FormConfig | undefined> { return of(FORMS.find(f => f.id === id)); }
}
