export interface Story {
  slug: string;

  title: string;

  category: string;

  publishedAt: string;

  readTime: string;

  excerpt: string;

  image: string;

  featured?: boolean;

  sections: {
    title: string;
    content: string[];
  }[];

  quote?: {
    text: string;
    author: string;
  };

  highlightsTitle?: string;

  highlights?: {
    title: string;
    description: string;
  }[];

  legalSignificance?: string;

  caseDetails?: {
    caseName: string;
    court: string;
    bench: string;
    decisionDate: string;
    caseNumber?: string;
    citation?: string;

    disclaimer?: string;
  };

  disclaimer?: string;

}

export const stories: Story[] = [
  {
    slug: "story-1",

    title:
      "Supreme Court Adopts Hybrid Work Policy, Introduces Carpooling and Virtual Hearings",

    category: "Supreme Court",

    publishedAt: "2026-05-15T09:00:00+05:30",

    readTime: "4 min read",

    excerpt:
      "The Supreme Court has introduced a hybrid work policy, expanded virtual hearings for specified matters, and encouraged carpooling among judges as part of new administrative measures aimed at improving efficiency and sustainability.",

    image: "/images/story1.png",
    
    sections: [
      {
        title: "Background",

        content: [
          "The Supreme Court of India has introduced a revised set of administrative measures through a circular issued on May 15, 2026, following recent directions from the Department of Personnel and Training. The changes are aimed at streamlining court operations, encouraging digital proceedings, and promoting environmentally conscious practices."
        ]
      },

      {
        title: "Virtual Hearings",

        content: [
          "According to the circular, all cases listed on miscellaneous days—including Mondays and Fridays—as well as matters scheduled during the Court's partial working days, will be heard exclusively through video conferencing. The Registry has been directed to ensure that hearing links are shared promptly, video conferencing facilities remain reliable, and technical assistance is readily available."
        ]
      },

      {
        title: "Hybrid Work Policy",

        content: [
          "The Court has also introduced a work-from-home arrangement for Registry employees. Up to 50% of staff in each branch may work remotely for two days each week while maintaining uninterrupted judicial administration through weekly duty rosters."
        ]
      },

      {
        title: "Sustainability Measures",

        content: [
          "Judges have additionally agreed to encourage carpooling wherever feasible as part of the Court's environmental sustainability initiative. The circular further clarifies that hybrid work arrangements remain subject to administrative requirements and may be modified whenever necessary."
        ]
      }
    ],

    quote: {
      text:
        "Hybrid work arrangements and technology-driven hearings can enhance judicial efficiency while ensuring continuity of access to justice.",
      author: "Supreme Court Circular"
    },

    highlightsTitle: "Key Highlights",

    highlights: [
      {
        title: "Virtual Hearings",
        description:
          "Miscellaneous day matters and specified proceedings will now be conducted through video conferencing."
      },
      {
        title: "Hybrid Working",
        description:
          "Registry employees may work remotely for up to two days a week subject to administrative requirements."
      },
      {
        title: "Carpooling Initiative",
        description:
          "Judges have been encouraged to adopt carpooling to promote sustainability and reduce fuel consumption."
      },
      {
        title: "Administrative Flexibility",
        description:
          "Authorities retain the power to withdraw hybrid arrangements whenever institutional requirements demand."
      }
    ],

    legalSignificance:
      "The circular represents a significant administrative modernization of the Supreme Court by integrating digital hearings, flexible work arrangements, and sustainability initiatives while ensuring uninterrupted judicial functioning.",

    caseDetails: {
      caseName: "Administrative Circular of the Supreme Court of India",
      court: "Supreme Court of India",
      bench: "Supreme Court Administration",
      decisionDate: "15 May 2026"
    },

    disclaimer:
      "This article is intended solely for informational purposes. Readers should refer to the official Supreme Court circular for complete administrative directions."
  },

  {
    slug: "story-2",

    title:
      "Fresh Section 21 Notice Mandatory to Initiate New Arbitration After Award Is Set Aside: Bombay High Court",

    category: "Bombay High Court",

    publishedAt: "2026-07-07T11:20:00+05:30",

    readTime: "6 min read",

    excerpt:
      "The Bombay High Court has ruled that once an arbitral award is set aside under Section 34 of the Arbitration and Conciliation Act, parties must issue a fresh notice under Section 21 before commencing a new round of arbitration.",

    image: "/images/story2.png",

    sections: [
      {
        title: "Background",

        content: [
          "The dispute arose from a partnership deed executed in December 1985 between the applicants and Respondent Nos. 1 and 2. An arbitral award delivered in April 2016 was subsequently set aside by the Bombay High Court under Section 34 of the Arbitration and Conciliation Act in October 2019.",

          "Following the setting aside of the award, the applicants issued a fresh notice under Section 21 in March 2024 before filing an application under Section 11 seeking appointment of an arbitrator."
        ]
      },

      {
        title: "Court's Findings",

        content: [
          "Justice Arun R. Pedneker held that the issuance of a fresh notice under Section 21 is mandatory whenever arbitration is recommenced after an earlier award has been set aside. The Court observed that arbitration legally commences only upon service of such notice unless the parties agree otherwise.",

          "The Bench clarified that limitation for filing a Section 11 application cannot be calculated independently of a valid Section 21 notice. The exclusion of time available under Section 43(4) can also be claimed only after arbitration has been properly reinitiated."
        ]
      },

      {
        title: "Issue of Non-Signatories",

        content: [
          "The Court also examined whether Respondent Nos. 3 and 4, who became partners under subsequent partnership deeds, could be compelled to participate in arbitration despite never signing the original arbitration agreement.",

          "Relying upon the Supreme Court decisions in Cox and Kings and Hindustan Petroleum Corporation Limited, the Court held that arbitration cannot be imposed merely on grounds of convenience or fairness. A referral court must first be satisfied that there is prima facie evidence showing an intention to bind such persons to the arbitration agreement."
        ]
      },

      {
        title: "Decision",

        content: [
          "The Court held that the fresh Section 21 notice had been issued within the prescribed limitation period after accounting for the Supreme Court's COVID-19 limitation extensions. Consequently, the Section 11 application against the original contracting parties was maintainable.",

          "Justice Sadhana Jadhav (Retd.), former Judge of the Bombay High Court, was appointed as the sole arbitrator. However, the proceedings against Respondent Nos. 3 and 4 were dismissed as they were not parties to the original arbitration agreement."
        ]
      }
    ],

    quote: {
      text:
        "A fresh notice under Section 21 is the legal commencement of a new arbitration and cannot be dispensed with merely because an earlier award has been set aside.",
      author: "Bombay High Court"
    },

    highlightsTitle: "Key Takeaways",

    highlights: [
      {
        title: "Fresh Notice Mandatory",
        description:
          "A new Section 21 notice must always precede a fresh arbitration after an arbitral award is set aside."
      },
      {
        title: "Limitation Begins with Notice",
        description:
          "The limitation period for recommencing arbitration is linked to a valid Section 21 notice and not merely the setting aside of the previous award."
      },
      {
        title: "Non-Signatories Protected",
        description:
          "Persons who are not parties to an arbitration agreement cannot be referred to arbitration without prima facie evidence showing their consent or legal relationship."
      },
      {
        title: "Section 43(4)",
        description:
          "The statutory exclusion of time is available only where arbitration has been properly recommenced in accordance with the Act."
      }
    ],

    legalSignificance:
      "The judgment reinforces the procedural safeguards governing arbitration by clarifying that every fresh arbitral proceeding requires a valid invocation under Section 21. It also reiterates that arbitration remains a consensual dispute resolution mechanism and cannot ordinarily bind persons who never agreed to arbitrate.",

    caseDetails: {
      caseName:
        "Hemant D. Shah HUF & Anr. v. Chittaranjan D. Shah HUF & Ors.",
      court: "Bombay High Court",
      bench: "Justice Arun R. Pedneker",
      decisionDate: "7 July 2026",
      caseNumber: "Commercial Arbitration Application No. 184 of 2026"
    },

    disclaimer:
      "This article is intended for informational purposes only and provides a summary of the Bombay High Court's judgment. Readers should refer to the complete judgment for the full legal reasoning and operative directions."
  },

  {
    slug: "story-3",

    title:
      "Supreme Court: Excluding Widow in Favour of Distant Relatives Casts Doubt on Validity of Will",

    category: "Supreme Court",

    publishedAt: "2026-07-07T10:45:00+05:30",

    readTime: "7 min read",

    excerpt:
      "The Supreme Court has ruled that a will completely excluding a surviving widow in favour of distant relatives naturally raises suspicion and requires strict proof that the document was executed voluntarily and with full understanding by the testator.",

    image: "/images/story3.png",

    sections: [
      {
        title: "Background",

        content: [
          "The dispute concerned agricultural land belonging to Chhajju Ram, an illiterate farmer who died without children. Following his death, his widow, Bhambo Devi, claimed ownership of the property as the sole surviving Class I heir.",

          "The defendants relied upon a registered will allegedly executed by the deceased in their favour. The widow challenged its validity, alleging that the document had never been voluntarily executed and was surrounded by suspicious circumstances."
        ]
      },

      {
        title: "Findings of the Lower Courts",

        content: [
          "Both the Trial Court and the First Appellate Court accepted the widow's claim after finding several unexplained circumstances surrounding the will. These included the complete exclusion of the widow, unexplained alterations in the registration endorsement, and the absence of any convincing evidence showing a close relationship between the deceased and the beneficiaries.",

          "However, the Himachal Pradesh High Court reversed these concurrent findings in second appeal after holding that the registered will had been duly proved through an attesting witness."
        ]
      },

      {
        title: "Supreme Court's Analysis",

        content: [
          "The Supreme Court disagreed with the High Court's approach and observed that excluding a surviving widow in favour of distant relatives naturally creates suspicion requiring careful judicial scrutiny. Since the deceased was illiterate, the burden upon the propounders of the will became even heavier.",

          "The Bench held that the defendants failed to satisfactorily explain the suspicious circumstances surrounding the document. The Court further observed that appellate courts exercising jurisdiction under Section 100 of the Code of Civil Procedure cannot ordinarily reassess concurrent factual findings unless a substantial question of law genuinely arises."
        ]
      },

      {
        title: "Decision",

        content: [
          "Allowing the appeal, the Supreme Court restored the concurrent judgments of the Trial Court and the First Appellate Court. It held that the defendants had failed to discharge the burden required in law to establish the genuineness of the disputed will.",

          "The widow's ownership and possession of the disputed property were consequently restored."
        ]
      }
    ],

    quote: {
      text:
        "A will completely excluding a surviving widow in favour of distant relatives naturally gives rise to suspicious circumstances requiring strict proof.",
      author: "Supreme Court"
    },

    highlightsTitle: "Key Takeaways",

    highlights: [
      {
        title: "Widow's Exclusion Raises Suspicion",
        description:
          "Complete disinheritance of a Class I heir without convincing explanation demands greater judicial scrutiny."
      },
      {
        title: "Higher Burden on Propounder",
        description:
          "The person relying upon the will must dispel every legitimate suspicion surrounding its execution."
      },
      {
        title: "Illiterate Testator",
        description:
          "Where the testator is illiterate, courts require stronger proof that the document was voluntarily executed with full knowledge."
      },
      {
        title: "Second Appeal Limited",
        description:
          "High Courts cannot ordinarily interfere with concurrent findings of fact unless a substantial question of law exists."
      }
    ],

    legalSignificance:
      "The judgment reiterates the well-settled principles governing proof of wills, emphasising that suspicious circumstances surrounding testamentary documents must be satisfactorily explained before probate or inheritance claims can succeed.",

    caseDetails: {
      caseName: "Sardari Lal v. Bishan Dass and Others",
      court: "Supreme Court of India",
      bench: "Justice Manoj Misra & Justice K.V. Viswanathan",
      decisionDate: "7 July 2026",
      citation: "2026 INSC 669"
    },

    disclaimer:
      "This summary is intended solely for informational purposes and should not be treated as legal advice. Readers are encouraged to refer to the complete judgment for the Court's detailed reasoning."
  },

  {
    slug: "story-4",

    title:
      "Patna High Court Directs DM to Ensure Legal Acquisition Before Constructing Road on Private Raiyati Land",

    category: "Patna High Court",

    publishedAt: "2026-07-07T10:30:00+05:30",

    readTime: "5 min read",

    excerpt:
      "The Patna High Court has held that the State cannot construct public infrastructure over privately owned raiyati land without first acquiring the property in accordance with law and paying lawful compensation.",

    image: "/images/story4.png",

    sections: [
      {
        title: "Background",

        content: [
          "The petitioner claimed ownership over ancestral raiyati land situated in Bhagalpur district. Although the land was mistakenly recorded as government property during a survey, an appellate court later declared it to be the petitioner's private property.",

          "Despite the civil court decree attaining finality, local authorities proceeded with construction of a village road over the land without initiating acquisition proceedings or paying compensation."
        ]
      },

      {
        title: "Court's Observations",

        content: [
          "Justice Rana Vikram Singh observed that public authorities cannot utilise private land for development projects without first complying with the statutory acquisition process. The Court described the conduct of the authorities as arbitrary and contrary to law.",

          "The Bench further criticised the administration for failing to respond to repeated representations made by the landowner while permitting construction activities to continue."
        ]
      },

      {
        title: "Violation of Property Rights",

        content: [
          "The Court held that the petitioner's ownership had already been conclusively established through the civil court decree. Consequently, the State could not rely upon outdated revenue records to justify occupation of the land.",

          "Even where land is required for a genuine public purpose, the Constitution and statutory framework require lawful acquisition and payment of compensation before possession can be taken."
        ]
      },

      {
        title: "Decision",

        content: [
          "The High Court directed the District Magistrate to personally verify the revenue records together with the civil court decree and ensure that no further construction is carried out unless acquisition proceedings are completed in accordance with law.",

          "The Court further directed that appropriate compensation must be paid if the land is acquired for public purposes."
        ]
      }
    ],

    quote: {
      text:
        "The State cannot take possession of private property for public purposes without first following the procedure established by law.",
      author: "Patna High Court"
    },

    highlightsTitle: "Key Takeaways",

    highlights: [
      {
        title: "Private Property Protected",
        description:
          "Government agencies cannot utilise private land merely because it is needed for a public project."
      },
      {
        title: "Acquisition is Mandatory",
        description:
          "Lawful land acquisition and payment of compensation must precede any public construction."
      },
      {
        title: "Administrative Accountability",
        description:
          "The District Magistrate was directed to personally supervise compliance with the Court's directions."
      },
      {
        title: "Revenue Errors Not Enough",
        description:
          "Incorrect revenue entries cannot override a binding civil court decree recognising private ownership."
      }
    ],

    legalSignificance:
      "The judgment reinforces constitutional protection of property rights by reiterating that public development projects cannot bypass statutory acquisition procedures or deny landowners their right to compensation.",

    caseDetails: {
      caseName: "Uttam Jha v. State of Bihar & Others",
      court: "Patna High Court",
      bench: "Justice Rana Vikram Singh",
      decisionDate: "7 July 2026",
      caseNumber: "Civil Writ Jurisdiction Case No. 7953 of 2026"
    },

    disclaimer:
      "This article is intended for informational purposes only and summarises the High Court's judgment. Readers should consult the complete decision for the full legal reasoning."
  },

  {
    slug: "story-6",

    title:
      "Bombay High Court Upholds AIMIM MLA's Election, Says Prayer for Victory Is Not a Religious Appeal for Votes",

    category: "Bombay High Court",

    publishedAt: "2026-07-14T11:30:00+05:30",

    readTime: "7 min read",

    excerpt:
      "The Bombay High Court has ruled that offering a prayer for electoral success, without asking voters to support a candidate because of religion, does not amount to a corrupt electoral practice under the Representation of the People Act.",

    image: "/images/story6.png",

    sections: [
      {
        title: "Election Challenge",

        content: [
          "The election petition challenged the victory of AIMIM MLA Mufti Mohammad Ismail Abdul Khalique from the Malegaon Central constituency. The petitioner alleged corrupt electoral practices based on religious speeches, campaign material and congregational prayers.",

          "It was also alleged that deceased voters had participated in the election and that communal divisions had been encouraged during campaigning."
        ]
      },

      {
        title: "Court's Analysis",

        content: [
          "Justice N.J. Jamadar observed that offering a Dua for electoral success differs fundamentally from requesting votes on the basis of religion. Likewise, the congregation's response of 'Amen' merely reflected agreement with the prayer and could not be treated as an electoral commitment.",

          "The Court reiterated that merely referring to religion in a speech does not automatically amount to a corrupt electoral practice unless there is a direct appeal asking electors to vote because of religion."
        ]
      },

      {
        title: "Insufficient Evidence",

        content: [
          "The Bench found that allegations concerning campaign speeches, pamphlets and voting irregularities lacked the detailed pleadings and supporting evidence required under election law.",

          "Claims regarding deceased voters were unsupported by polling records, affidavits or other reliable evidence."
        ]
      },

      {
        title: "Decision",

        content: [
          "Holding that the election petition failed to disclose a complete cause of action, the Bombay High Court rejected the petition under Order VII Rule 11 CPC and upheld the returned candidate's election."
        ]
      }
    ],

    quote: {
      text:
        "A prayer seeking electoral success cannot by itself be equated with an appeal seeking votes on religious grounds.",
      author: "Bombay High Court"
    },

    highlightsTitle: "Key Takeaways",

    highlights: [
      {
        title: "Prayer ≠ Religious Appeal",
        description:
          "Religious prayers alone do not amount to corrupt electoral practice."
      },
      {
        title: "Strict Pleading Required",
        description:
          "Election petitions must contain detailed material facts and supporting particulars."
      },
      {
        title: "Evidence Matters",
        description:
          "Broad allegations without documentary support cannot invalidate an election."
      },
      {
        title: "Religion in Speech",
        description:
          "References to religion become unlawful only when they directly solicit votes on religious grounds."
      }
    ],

    legalSignificance:
      "The judgment clarifies the distinction between religious expression and unlawful electoral appeals under the Representation of the People Act.",

    caseDetails: {
      caseName:
        "Mufti Mohammad Ismail Abdul Khalique v. Shaikh Asif Shaikh Rashid & Others",
      court: "Bombay High Court",
      bench: "Justice N.J. Jamadar",
      decisionDate: "14 July 2026",
      citation: "2026:BHC-OS:12567"
    },

    disclaimer:
      "This summary is intended solely for educational and informational purposes and should not be treated as legal advice."
  },

  {
    slug: "story-7",

    title:
      "Allahabad High Court Upholds Sealing of Clinic, Says Electro Homeopathy Qualification Does Not Authorise Allopathic Practice",

    category: "Allahabad High Court",

    publishedAt: "2026-07-17T10:00:00+05:30",

    readTime: "6 min read",

    excerpt:
      "The Allahabad High Court has held that qualifications in electro homeopathy do not authorise the practice of allopathic medicine, observing that practising an unfamiliar medical system amounts to quackery and endangers public health.",

    image: "/images/story7.png",

      sections: [
      {
        title: "Background",

        content: [
          "The petitioner challenged the sealing of his clinic after authorities concluded that he was administering allopathic medicines despite possessing only qualifications in electro homeopathy and community health.",

          "Following an inspection, the Chief Medical Officer found multiple statutory violations and initiated both regulatory and criminal proceedings."
        ]
      },

      {
        title: "Regulatory Violations",

        content: [
          "Apart from lacking recognised medical qualifications, the clinic was found to be unregistered, lacked biomedical waste management facilities, had no fire safety clearance, failed to maintain infection control standards and permitted unqualified persons to provide treatment.",

          "The Court observed that each of these deficiencies independently justified regulatory action."
        ]
      },

      {
        title: "Court's Analysis",

        content: [
          "The Bench reiterated that registration under one system of medicine does not authorise practice under another unless specifically recognised by law. Relying upon Mukhtiar Chand v. State of Punjab, the Court held that only recognised allopathic practitioners may administer modern medicine.",

          "The Court further observed that Article 19(1)(g) permits the State to regulate professions through reasonable restrictions in the interest of public health."
        ]
      },

      {
        title: "Decision",

        content: [
          "Finding no illegality in the decision of the Chief Medical Officer, the High Court dismissed the writ petition and upheld the order sealing the clinic."
        ]
      }
    ],

    quote: {
      text:
        "A person who practises a system of medicine without possessing the necessary knowledge is a quack and merely pretends to possess medical skill.",
      author: "Allahabad High Court"
    },

    highlightsTitle: "Key Takeaways",

    highlights: [
      {
        title: "Electro Homeopathy ≠ Allopathy",
        description:
          "Qualification in one medical system does not authorise practice in another."
      },
      {
        title: "Public Health First",
        description:
          "Medical regulation exists to protect patients from unqualified treatment."
      },
      {
        title: "Clinic Standards Mandatory",
        description:
          "Registration, biomedical waste disposal, fire safety and infection control are statutory requirements."
      },
      {
        title: "Professional Regulation",
        description:
          "Reasonable restrictions under Article 19(1)(g) permit regulation of medical professions."
      }
    ],

    legalSignificance:
      "The judgment reinforces the Supreme Court's long-standing principle that cross-practice without statutory recognition is impermissible and highlights the constitutional importance of regulating healthcare professions in the interest of public safety.",

    caseDetails: {
      caseName: "Santosh Kumar Sharma v. State of Uttar Pradesh",
      court: "Allahabad High Court",
      bench: "Justice J.J. Munir & Justice Indrajeet Shukla",
      decisionDate: "10 July 2026",
      caseNumber: "WRIT-C No. 21019 of 2026"
    },

    disclaimer:
      "This article summarises the judgment for informational purposes and should not be treated as legal or medical advice."
  },
  
  {
    slug: "story-9",

    title:
      "Disability Reservation Cannot Be Sub-Classified by Caste, Rules Himachal Pradesh High Court",

    category: "Himachal Pradesh High Court",

    publishedAt: "2026-07-30T10:00:00+05:30",

    readTime: "5 min read",

    excerpt:
      "The Himachal Pradesh High Court has held that reservation for Persons with Disabilities cannot ordinarily be further sub-classified on the basis of caste, directing the State to appoint a hearing-impaired candidate who was wrongly denied selection.",

    image: "/images/story9.png",

    sections: [
      {
        title: "Background",

        content: [
          "The petitioner, a hearing-impaired candidate with 46% permanent disability, had applied for the post of Physical Education Teacher (PET) under a special recruitment drive for Persons with Disabilities (PwDs). Although he secured higher marks than the only other candidate in the hearing-impaired category from Kullu district, he was denied appointment after the State treated the post as reserved for Scheduled Caste candidates within the disability category.",

          "Challenging the decision, the petitioner argued that neither the recruitment notification nor the interview call letter mentioned any such reservation and that disability reservation, being a form of horizontal reservation, could not legally be sub-classified on the basis of caste."
        ]
      },

      {
        title: "Court's Observations",

        content: [
          "Justice Jiya Lal Bhardwaj examined the recruitment records and found that the State had never disclosed that the hearing-impaired post was reserved for Scheduled Caste candidates. The Court observed that even if such a classification had been introduced subsequently, it would be contrary to the principles governing horizontal reservation.",

          "Relying on the Supreme Court's decision in Mahesh Gupta v. Yashwant Kumar Ahirwar (2007), the Court reiterated that persons with disabilities constitute a distinct class for the purpose of horizontal reservation and cannot ordinarily be subjected to further caste-based classification."
        ]
      },

      {
        title: "Horizontal Reservation Explained",

        content: [
          "The High Court distinguished between vertical reservation under Article 16(4) of the Constitution, which applies to categories such as Scheduled Castes, Scheduled Tribes and Other Backward Classes, and horizontal reservation under Article 16(1), which applies to categories including persons with disabilities.",

          "Holding that the State's action blurred this constitutional distinction, the Court concluded that excluding the petitioner solely because he belonged to the general category was arbitrary, discriminatory and legally unsustainable."
        ]
      },

      {
        title: "Decision",

        content: [
          "The Court also rejected the State's contention that appointments under the disability category could be confined to candidates from a particular district, holding that eligible PwD candidates across the State were entitled to equal consideration unless a valid legal basis existed for such restriction.",

          "Considering the prolonged litigation and the petitioner's higher merit, the High Court directed the State Government to appoint him as Physical Education Teacher with consequential service benefits. Monetary benefits for the intervening period were directed to remain notional, while salary would become payable if the appointment was not offered within three months."
        ]
      }
    ],

    quote: {
      text:
        "Reservation for Persons with Disabilities is a form of horizontal reservation and cannot ordinarily be sub-classified on the basis of caste.",
      author: "Himachal Pradesh High Court"
    },

    highlightsTitle: "Key Takeaways",

    highlights: [
      {
        title: "No Caste-Based Split",
        description:
          "Posts reserved for Persons with Disabilities cannot ordinarily be further reserved on the basis of caste."
      },
      {
        title: "Horizontal Reservation",
        description:
          "Disability reservation operates independently of caste-based vertical reservation under the constitutional framework."
      },
      {
        title: "Transparent Recruitment",
        description:
          "Reservation conditions must be clearly disclosed in recruitment notifications and interview communications."
      },
      {
        title: "Appointment Ordered",
        description:
          "The Court granted direct appointment with consequential service benefits instead of directing a fresh recruitment process."
      }
    ],

    legalSignificance:
      "The judgment reinforces the constitutional distinction between vertical and horizontal reservation, affirming that disability reservation is intended to benefit all eligible persons with disabilities irrespective of caste. It also underscores the importance of transparency in public recruitment and protects candidates from arbitrary changes to reservation criteria after the selection process has commenced.",

    caseDetails: {
      caseName: "Hoshiyar Singh v. State of Himachal Pradesh & Others",
      court: "Himachal Pradesh High Court",
      bench: "Justice Jiya Lal Bhardwaj",
      decisionDate: "30 July 2026"
    },

    disclaimer:
      "This article provides an editorial summary of the Himachal Pradesh High Court's judgment and is intended solely for informational purposes."
  },

  {
    slug: "story-11",

    title:
      "Supreme Court: State Cannot Delegate Power to Refer Working Journalists' Dues Disputes to Labour Court",

    category: "Supreme Court",

    publishedAt: "2026-08-12T19:00:00+05:30",

    readTime: "6 min read",

    excerpt:
      "The Supreme Court has ruled that State Governments cannot delegate their statutory power under Section 17(2) of the Working Journalists Act to refer disputes relating to unpaid dues to Labour Courts.",

    image: "/images/story11.png",

    sections: [
      {
        title: "Background of the Case",

        content: [
          "The Supreme Court has held that the State Government cannot delegate its statutory power under Section 17(2) of the Working Journalists and Other Newspaper Employees (Conditions of Service) and Miscellaneous Provisions Act, 1955 to refer disputes concerning unpaid dues to a Labour Court.",

          "A Division Bench comprising Justice Dipankar Datta and Justice Sheel Nagu observed that while Section 17(1) expressly permits delegation of recovery powers to a specified authority, the statute contains no similar provision authorizing delegation of the power to make a reference under Section 17(2).",

          "The proceedings arose from claims filed by newspaper employees and journalists' unions seeking recovery of unpaid dues from their employers, including the Dainik Bhaskar Group and All India Reporter Private Limited."
        ]
      },

      {
        title: "Challenge to Maharashtra Government's Delegation",

        content: [
          "The dispute centered on a notification issued on May 11, 2016, by the Industries, Energy and Labour Department of the Government of Maharashtra.",

          "Through this notification, the State Government delegated its powers under Section 17(2) to Additional and Deputy Commissioners of Labour, authorizing them to make references to Labour Courts.",

          "The employers challenged the validity of the notification, arguing that the statutory power under Section 17(2) could not be delegated."
        ]
      },

      {
        title: "Supreme Court Examines the Structure of Section 17",

        content: [
          "The Court carefully examined the framework of Section 17 and noted that sub-sections (1), (2), and (3) establish separate stages in the process for recovering dues.",

          "Under Section 17(1), the State Government may authorize a specified authority to exercise powers relating to the recovery of amounts due to newspaper employees.",

          "However, once the employer disputes the claim, the process moves to Section 17(2), which specifically requires the State Government itself to determine whether a dispute exists that requires adjudication by a Labour Court."
        ]
      },

      {
        title: "Delegation Under Section 17(1) Cannot Be Extended to Section 17(2)",

        content: [
          "The Bench relied on the legal principle 'expressio unius est exclusio alterius,' which means that the express inclusion of one thing implies the exclusion of another.",

          "The Court observed that Parliament deliberately included a delegation mechanism under Section 17(1) but omitted any similar provision under Section 17(2).",

          "Accordingly, the Court held that the delegation expressly permitted under Section 17(1) could not be expanded by implication to include the separate statutory function under Section 17(2)."
        ]
      },

      {
        title: "State Government Must Independently Form Its Satisfaction",

        content: [
          "The Supreme Court emphasized that making a reference to a Labour Court is not a purely administrative or mechanical exercise.",

          "Before making a reference, the State Government must independently evaluate the available material and determine whether a genuine dispute exists between the employee and the employer.",

          "Although authorities exercising delegated powers under Section 17(1) may collect relevant material, the final satisfaction required under Section 17(2) must be that of the State Government itself."
        ]
      },

      {
        title: "Article 142 Used to Protect Pending Proceedings",

        content: [
          "While declaring the delegation invalid, the Supreme Court also considered the practical consequences of its decision on numerous pending and completed proceedings.",

          "To prevent widespread disruption, the Court exercised its extraordinary powers under Article 142 of the Constitution and directed the Government of Maharashtra to independently reconsider all affected references within six months.",

          "The Court further clarified that where a fresh reference is made, proceedings before the Labour Court or the High Court may continue from the stage already reached rather than beginning again from the start."
        ]
      },

      {
        title: "Completed Proceedings Will Remain Unaffected",

        content: [
          "The Court also protected proceedings that had already concluded where the validity of the reference had never been challenged.",

          "According to the Bench, this approach strikes a balance between maintaining statutory compliance and preventing unnecessary hardship for employees and employers who had already participated in lengthy litigation."
        ]
      }
    ],

    quote: {
      text:
        "The State Government cannot delegate its statutory power under Section 17(2) to make a reference to a Labour Court when the statute itself does not authorize such delegation.",
      author: "Supreme Court of India"
    },

    highlightsTitle: "Key Takeaways",

    highlights: [
      {
        title: "No Delegation Under Section 17(2)",
        description:
          "The State Government cannot delegate its power to refer disputes under Section 17(2) of the Working Journalists Act."
      },

      {
        title: "Section 17(1) and 17(2) Are Distinct",
        description:
          "Delegation expressly permitted under Section 17(1) cannot automatically extend to Section 17(2)."
      },

      {
        title: "Independent Satisfaction Is Mandatory",
        description:
          "The State Government must independently determine whether a dispute requires adjudication by a Labour Court."
      },

      {
        title: "Article 142 Relief Granted",
        description:
          "The Supreme Court used its constitutional powers to preserve pending proceedings affected by the invalid delegation."
      }
    ],

    legalSignificance:
      "The judgment reinforces an important principle of administrative law: statutory powers can only be delegated when the legislature expressly permits such delegation. The decision also demonstrates how Article 142 can be used to balance legal correctness with practical justice.",

    caseDetails: {
      caseName:
        "Sudhir & Ors. v. Head of Human Resource, Dainik Bhaskar Group (D.B. Corp. Ltd.) & Ors.",

      court: "Supreme Court of India",

      bench: "Justice Dipankar Datta and Justice Sheel Nagu",

      decisionDate: "12 August 2026",

      citation: "2026 INSC 834",

      disclaimer:
        "This article is intended for informational and educational purposes only and should not be construed as legal advice. Readers should consult the official judgment for authoritative guidance."
    }
  },
  {
    slug: "story-12",

    title:
      "Supreme Court Stays Allahabad High Court Proceedings in Rahul Gandhi Disproportionate Assets Case; Restrains CBI and ED From Filing Reports",

    category: "Supreme Court",

    publishedAt: "2026-08-17T13:00:00+05:30",

    readTime: "7 min read",

    excerpt:
      "The Supreme Court has directed the Allahabad High Court to defer further proceedings in the disproportionate assets matter involving Rahul Gandhi and restrained the CBI, ED and other authorities from submitting inquiry reports pursuant to the High Court's earlier directions.",

    image: "/images/story12.png",

    sections: [
      {
        title: "Background of the Case",

        content: [
          "The Supreme Court was hearing a Special Leave Petition filed by Rahul Gandhi challenging an order of the Allahabad High Court directing investigative agencies to verify allegations of disproportionate assets levelled against him.",

          "The complaint was filed by S. Vignesh Shishir, a BJP worker from Karnataka, who alleged that Rahul Gandhi possessed assets disproportionate to his known sources of income.",

          "A Bench comprising Chief Justice Surya Kant, Justice Joymalya Bagchi and Justice V. Mohana issued notice to the respondents while considering the challenge."
        ]
      },

      {
        title: "Supreme Court Stays Further Proceedings",

        content: [
          "Pending further consideration of the petition, the Supreme Court directed that no reports should be submitted by the CBI, the Enforcement Directorate or any other authority to the Allahabad High Court pursuant to the impugned order.",

          "The Court also directed the Allahabad High Court to defer the next date of hearing until further orders."
        ]
      },

      {
        title: "Natural Justice Concerns Raised by the Bench",

        content: [
          "During the hearing, the Bench questioned whether a court could direct an investigative agency to undertake an inquiry without first providing the affected party an opportunity to be heard.",

          "Chief Justice Surya Kant observed that investigative agencies possess independent statutory authority to initiate proceedings when prima facie material exists. However, a different legal issue arises when the investigation is initiated because of a judicial direction.",

          "The Court indicated that the principles of natural justice may require an opportunity of hearing when judicial intervention compels an investigation."
        ]
      },

      {
        title: "Distinction Between Statutory Powers and Court-Directed Investigation",

        content: [
          "The Bench distinguished investigations initiated independently by statutory authorities from those undertaken pursuant to judicial directions.",

          "The Court observed that investigative agencies do not ordinarily require permission from an accused before registering a case when the law authorizes such action.",

          "However, the judges noted that a court-directed inquiry raises separate questions concerning procedural fairness, separation of powers and the requirement to hear the affected party."
        ]
      },

      {
        title: "Arguments Presented Before the Court",

        content: [
          "Senior Advocate Kapil Sibal, appearing for Rahul Gandhi, challenged the Allahabad High Court's directions and also sought the transfer of the proceedings.",

          "Additional Solicitor General S.V. Raju, appearing for the CBI, submitted that no FIR had been registered and that the agency had merely undertaken verification of the complaint.",

          "Appearing in person, S. Vignesh Shishir argued that the proceedings remained at the pre-FIR stage and relied upon the Supreme Court's decision in CBI v. Devendra Ammal & Ors. to contend that an accused does not ordinarily have a right to be heard at that stage."
        ]
      },

      {
        title: "Additional Issues Raised During the Hearing",

        content: [
          "During the proceedings, Kapil Sibal also raised concerns regarding information appearing in the media despite the matter allegedly involving sealed-cover proceedings.",

          "The broader dispute also includes separate allegations concerning Rahul Gandhi's citizenship, including claims relating to a company incorporated in the United Kingdom, corporate records and earlier complaints submitted to the Ministry of Home Affairs.",

          "The Supreme Court clarified that the present proceedings were confined to the challenge against the Allahabad High Court's directions relating to the disproportionate assets complaint."
        ]
      },

      {
        title: "Interim Directions of the Supreme Court",

        content: [
          "The Supreme Court issued notice to the respondents, restrained investigative agencies from submitting inquiry reports to the Allahabad High Court, directed the High Court to defer further proceedings and ordered service upon the respondent through dasti.",

          "The Court has not yet examined the merits of the allegations or finally adjudicated the disproportionate assets complaint."
        ]
      }
    ],

    quote: {
      text:
        "When an investigation is initiated pursuant to a judicial direction, the principles of natural justice may require consideration of whether the affected party should first be heard.",
      author: "Supreme Court of India"
    },

    highlightsTitle: "Key Takeaways",

    highlights: [
      {
        title: "High Court Proceedings Deferred",
        description:
          "The Allahabad High Court has been directed to defer further proceedings until further orders."
      },

      {
        title: "CBI and ED Restrained",
        description:
          "Investigative agencies have been prohibited from submitting inquiry reports pursuant to the High Court's order."
      },

      {
        title: "Natural Justice Question Raised",
        description:
          "The Supreme Court questioned whether a court can direct an investigation without hearing the affected party."
      },

      {
        title: "No FIR Registered",
        description:
          "The CBI informed the Court that it had only verified the complaint and had not registered an FIR."
      }
    ],

    legalSignificance:
      "The case raises important questions concerning the limits of judicially directed investigations, the application of natural justice principles at the pre-investigation stage and the distinction between an agency's independent statutory powers and investigations initiated through court orders.",

    caseDetails: {
      caseName: "Rahul Gandhi v. S. Viginesh Shishir & Ors.",
      court: "Supreme Court of India",
      bench:
        "Chief Justice Surya Kant, Justice Joymalya Bagchi and Justice V. Mohana",
      decisionDate: "17 August 2026",
      caseNumber: "Diary No. 47728/2026"
    },

    disclaimer:
      "This article is intended solely for informational and educational purposes and should not be construed as legal advice. Readers should refer to the official order for authoritative guidance."
  },
  {
    slug: "story-13",

    title:
      "Allahabad HC: Order Framing Charges Under NIA Act Is Appealable; Article 227 Petition Before Single Judge Not Maintainable",

    category: "Allahabad High Court",

    publishedAt: "2026-08-19T12:00:00+05:30",

    readTime: "6 min read",

    excerpt:
      "The Allahabad High Court has held that an order framing charges under the NIA Act is not an interlocutory order and can therefore be challenged through a statutory appeal under Section 21 of the Act rather than by filing a petition under Article 227 of the Constitution.",

    image: "/images/story13.png",

    sections: [
      {
        title: "Background of the Case",

        content: [
          "The petitioner challenged an order passed by the Special Judge, NIA, Lucknow, framing charges under Section 121-A of the IPC in a case involving offences under the Official Secrets Act, 1923.",

          "Instead of filing an appeal under Section 21 of the National Investigation Agency Act, 2008, the petitioner invoked the supervisory jurisdiction of the High Court under Article 227 of the Constitution.",

          "The State opposed the petition, arguing that the NIA Act itself provides a specific appellate remedy against orders passed by Special Courts."
        ]
      },

      {
        title: "Whether an Order Framing Charges Is an Interlocutory Order",

        content: [
          "The principal issue before the Court was whether an order framing charges falls within the expression 'interlocutory order' under Section 21 of the NIA Act.",

          "Section 21 permits appeals against any judgment, sentence or order of a Special Court except interlocutory orders.",

          "The Court held that the legal position is well settled and that an order framing charges cannot be treated as an interlocutory order."
        ]
      },

      {
        title: "Court Examines the Scope of Section 21",

        content: [
          "Justice Subhash Vidyarthi observed that Section 21 excludes only interlocutory orders from the appellate framework and does not restrict appeals solely to final orders.",

          "The Court clarified that it was unnecessary to determine whether an order framing charges is a final order because the statute itself only excludes interlocutory orders.",

          "Accordingly, an order framing charges remains appealable under the NIA Act."
        ]
      },

      {
        title: "V.C. Shukla Cannot Be Applied Mechanically",

        content: [
          "The petitioner relied upon the Supreme Court's decision in V.C. Shukla v. State to argue that an order framing charges could be considered interlocutory.",

          "The High Court rejected the argument, noting that V.C. Shukla was decided under the Special Courts Act, 1979 and not under the NIA Act.",

          "The Court emphasized that judicial precedents must be interpreted in the context of the issues they actually decide and should not be treated as statutory provisions."
        ]
      },

      {
        title: "Differences Between the Special Courts Act and the NIA Act",

        content: [
          "Relying on the Constitution Bench judgment in P.S. Sathappan v. Andhra Bank Ltd., the Court highlighted significant differences between the two statutes.",

          "Under the repealed Special Courts Act, Special Courts were presided over by sitting High Court Judges and appeals lay directly before the Supreme Court.",

          "Under the NIA Act, however, Special Courts are presided over by Sessions Judges, while appeals lie before a Division Bench of the High Court."
        ]
      },

      {
        title: "Article 227 Cannot Be Used to Bypass a Statutory Appeal",

        content: [
          "The Court held that permitting a challenge under Article 227 despite the availability of a statutory appeal would allow a Single Judge to examine an order that the legislature intended to be reviewed by a Division Bench.",

          "Such an approach, according to the Court, would violate the statutory scheme and principles of judicial discipline.",

          "The High Court therefore dismissed the petition while granting liberty to the petitioner to file an appeal under Section 21 of the NIA Act before the appropriate Division Bench."
        ]
      }
    ],

    quote: {
      text:
        "An order framing charges is not an interlocutory order.",
      author: "Allahabad High Court"
    },

    highlightsTitle: "Key Takeaways",

    highlights: [
      {
        title: "Charge Orders Are Appealable",
        description:
          "An order framing charges under the NIA Act is not an interlocutory order and can be challenged through a statutory appeal."
      },

      {
        title: "Section 21 Interpreted Broadly",
        description:
          "Section 21 excludes only interlocutory orders and does not limit appeals exclusively to final orders."
      },

      {
        title: "V.C. Shukla Distinguished",
        description:
          "The Court held that the interpretation adopted under the Special Courts Act cannot automatically be applied to the NIA Act."
      },

      {
        title: "Article 227 Not Maintainable",
        description:
          "A petition under Article 227 cannot be used to bypass the appellate mechanism specifically provided under the NIA Act."
      }
    ],

    legalSignificance:
      "The judgment reinforces the principle that statutory appellate remedies must ordinarily be exhausted before invoking the High Court's supervisory jurisdiction. It also clarifies that orders framing charges under the NIA Act are appealable and cannot be classified as merely interlocutory orders.",

    caseDetails: {
      caseName:
        "Satendra Siwal v. State of U.P. Thru. Prin. Secy. Home Lko. and 2 Others",

      court: "Allahabad High Court, Lucknow Bench",

      bench: "Justice Subhash Vidyarthi",

      decisionDate: "19 August 2026",

      citation: "2026:AHC-LKO:56814"
    },

    disclaimer:
      "This article is intended for informational and educational purposes only and should not be construed as legal advice. Readers should consult the official judgment for authoritative guidance."
  },
  
  {
    slug: "story-15",

    title:
        "Himachal Pradesh HC: Married Daughter Cannot Be Denied Nautor Patta Solely On Ground Of Marriage",

    category: "Himachal Pradesh High Court",

    publishedAt: "2026-09-17T12:30:00+05:30",

    readTime: "10 min read",

    excerpt:
        "The Himachal Pradesh High Court has held that the Nautor Land Rules, 1968 do not disqualify a married daughter from claiming land as a legal heir, and that an administrative clarification cannot override statutory rules.",

    image: "/images/story15.png",

    sections: [
        {
            title: "Background of the Case",

            content: [
                "The Himachal Pradesh High Court examined whether a married daughter could be denied issuance of a patta in respect of Nautor land solely because of her marital status.",

                "The petitioner's father had been allotted 3 bighas and 2 biswas of land under the Himachal Pradesh Nautor Land Rules, 1968 in 1972. He remained in cultivating possession of the property until his death in 1990.",

                "Although a patta was subsequently prepared in favour of the petitioner's mother, it remained unsigned. After the mother died in 2012, the petitioner, being the couple's only surviving legal heir, applied in January 2023 for issuance of the patta in her favour."
            ]
        },

        {
            title: "Dispute Over Rejection of Patta Application",

            content: [
                "The Sub-Divisional Magistrate recommended the petitioner's claim. However, the Additional District Magistrate rejected her application on January 1, 2024.",

                "The rejection was based upon an administrative clarification issued in 1980, which was treated by the authorities as preventing allotment of Nautor land in favour of married daughters.",

                "The petitioner challenged the decision before the High Court, contending that her claim was based on her status as a Class-I legal heir and not merely on the fact that she was a daughter."
            ]
        },

        {
            title: "Petitioner Claimed As Class-I Legal Heir",

            content: [
                "The petitioner argued that she was not seeking allotment of a fresh parcel of Nautor land merely because she was a daughter.",

                "Her claim arose from her status as the surviving Class-I legal heir of her deceased parents in respect of land that had already been sanctioned and cultivated by them.",

                "She further submitted that an administrative clarification could not create an eligibility restriction that was absent from the statutory Nautor Land Rules themselves."
            ]
        },

        {
            title: "High Court Examines Rule 8",

            content: [
                "The Court examined Rule 8 of the Himachal Pradesh Nautor Land Rules, 1968.",

                "The provision prevents a son, daughter or wife from independently applying for Nautor land during the lifetime of the father or husband, as the case may be.",

                "The Court found that the Rule does not create a continuing prohibition against a married daughter inheriting or claiming land after succession has opened. Consequently, the petitioner's marital status could not by itself defeat her claim as a legal heir."
            ]
        },

        {
            title: "Administrative Clarification Cannot Override Statutory Rules",

            content: [
                "The High Court considered the 1980 administrative clarification relied upon by the authorities and held that such an administrative communication could not supersede the statutory Nautor Land Rules.",

                "The Court also noted developments in succession law concerning the property rights of daughters and referred to the recognition of coparcenary rights of daughters under the Hindu Succession Act, 1956.",

                "The Bench consequently rejected the approach of treating marriage as a continuing legal disqualification for a daughter claiming property through succession."
            ]
        },

        {
            title: "Reliance On Supreme Court's Decision In Kusum Nisha",

            content: [
                "The High Court relied upon the Supreme Court's reasoning in Kusum Nisha v. State of U.P. & Others, Civil Appeal No. 7667 of 2025, decided on June 2, 2023.",

                "The reasoning relied upon by the High Court rejects the assumption that a daughter's marriage automatically severs her legal and familial connection with her parental family.",

                "The High Court considered such a gender-based presumption inconsistent with the equality guarantee under Article 14 of the Constitution, particularly where the petitioner's claim was founded upon her status as a Class-I legal heir."
            ]
        },

        {
            title: "Order Of Rejection Set Aside",

            content: [
                "The High Court quashed the order dated January 1, 2024 by which the petitioner's application for issuance of the patta had been rejected.",

                "The authorities were directed to reconsider her application afresh in accordance with the applicable Rules.",

                "If the petitioner was otherwise found eligible, the respondents were directed to complete the process of sanction and issuance of the patta within two months."
            ]
        }
    ],

    quote: {
        text:
            "Petitioner herein is not claiming Patta on account of her being unmarried daughter... rather she being Class-I legal heir... prayed for issuance of Patta in her favour.",
        author: "Himachal Pradesh High Court"
    },

    highlightsTitle: "Key Takeaways",

    highlights: [
        {
            title: "Marriage Is Not A Disqualification",
            description:
                "A daughter's marital status cannot, by itself, be treated as a bar to claiming Nautor land as a legal heir."
        },

        {
            title: "Class-I Heirship Recognised",
            description:
                "The petitioner's claim was considered in her capacity as the surviving Class-I legal heir of the original grantees."
        },

        {
            title: "Administrative Orders Cannot Override Rules",
            description:
                "An administrative clarification cannot create a restriction that is absent from the statutory Nautor Land Rules."
        },

        {
            title: "Article 14 Equality Principle",
            description:
                "The Court considered the assumption that marriage severs a daughter's connection with her parental family inconsistent with the constitutional guarantee of equality."
        }
    ],

    legalSignificance:
        "The judgment clarifies that marital status cannot by itself operate as a disqualification where a daughter claims property or land through her status as a legal heir. It also reinforces the principle that administrative instructions cannot override statutory rules and highlights the relevance of equality principles in rejecting gender-based assumptions concerning daughters' rights.",

    caseDetails: {
        caseName:
            "Shanti v. State of Himachal Pradesh & Others",

        court: "Himachal Pradesh High Court",

        bench: "Justice Sandeep Sharma",

        decisionDate: "17 September 2026",

        citation: "2026:HHC:39123"
    },

    disclaimer:
        "This article provides an editorial summary of the Himachal Pradesh High Court's judgment and is intended solely for informational and educational purposes. Readers should consult the official judgment and applicable statutory provisions for authoritative legal guidance."
  },
  {
    slug: "story-16",

    title:
        "Supreme Court: POCSO Presumptions Cannot Replace Proof; Accused Acquitted After Prosecution Evidence Found Unreliable",

    category: "Supreme Court",

    publishedAt: "2026-09-18T15:50:00+05:30",

    readTime: "10 min read",

    excerpt:
        "The Supreme Court has held that the presumptions under Sections 29 and 30 of the POCSO Act arise only after the prosecution establishes the foundational facts necessary for their operation, and cannot substitute for proof beyond reasonable doubt.",

    image: "/images/story16.png",

    sections: [
        {
            title: "Supreme Court Examines POCSO Conviction",

            content: [
                "The Supreme Court has clarified that the reverse-burden provisions under the Protection of Children from Sexual Offences Act, 2012 do not permit courts to accept the prosecution's case without carefully examining the evidence.",

                "A Bench comprising Justice Prashant Kumar Mishra and Justice N.V. Anjaria considered two appeals challenging a common judgment of the Delhi High Court, which had affirmed the conviction imposed by the designated POCSO Special Court.",

                "The appellant had been convicted under Section 363 of the Indian Penal Code, 1860 for kidnapping and Section 6 of the POCSO Act for aggravated penetrative sexual assault."
            ]
        },

        {
            title: "Prosecution Alleged Assault After Child Went To Accused's House",

            content: [
                "The prosecution alleged that the child, aged approximately two-and-a-half years, went to the adjoining house of the accused while playing.",

                "It was alleged that the accused subsequently took the child to a park where he sexually assaulted her.",

                "The child's mother relied upon what she stated was the account given by the child, alleged bloodstains on the child's clothing and a consultation with a private doctor.",

                "Because of the child's very young age, her statement could not be formally recorded.",

                "The defence disputed the prosecution version and alleged that the criminal complaint had been motivated by an earlier dispute between the two households concerning a shared water connection."
            ]
        },

        {
            title: "Trial Court And High Court Upheld Conviction",

            content: [
                "The trial court convicted the appellant under Section 363 IPC and Section 6 of the POCSO Act.",

                "The appellant was sentenced to one year of rigorous imprisonment for kidnapping and ten years of rigorous imprisonment for the POCSO offence, along with fines. He was acquitted of the charge under Section 506 IPC.",

                "The Delhi High Court subsequently upheld the conviction.",

                "While affirming the conviction, the High Court treated discrepancies in the prosecution witnesses' accounts as relatively minor and relied upon the statutory presumption under Section 29 of the POCSO Act."
            ]
        },

        {
            title: "Material Contradictions In Mother's Evidence",

            content: [
                "The Supreme Court found significant inconsistencies in the mother's account concerning the alleged consultation with the private doctor.",

                "The contradictions included discrepancies concerning when the consultation took place and who accompanied the child.",

                "The Court also noticed improvements in the mother's version during the proceedings.",

                "The private doctor had not prepared treatment records, and there was no independent corroboration for his assertion that the police had been informed about the alleged incident.",

                "The Supreme Court therefore examined the reliability of the prosecution evidence as a whole rather than treating the statutory presumption as determinative."
            ]
        },

        {
            title: "Medical And Forensic Evidence Did Not Support Prosecution",

            content: [
                "The Supreme Court examined the medical and forensic material placed on record.",

                "The forensic examination detected neither semen nor an isolatable male DNA profile on the relevant exhibits. No blood was detected on the child's clothing.",

                "The Court also found that the hospital findings did not support the account given by the private doctor.",

                "The Court considered the prosecution's reliance on State of U.P. v. Babul Nath (1994), noting that the absence of injuries or semen may not, by itself, disprove sexual assault in an appropriate factual situation.",

                "However, the Court found the present case materially different because the medical evidence, read together with the FSL report, did not merely fail to corroborate the prosecution case but ruled out the possibility of the alleged penetrative act."
            ]
        },

        {
            title: "Standard Of Reliable Witness Reiterated",

            content: [
                "The Supreme Court referred to its earlier decision in Rai Sandeep alias Deepu v. State (NCT of Delhi) (2012), as reiterated in Ganesan v. State represented by its Inspector of Police (2020).",

                "The Court explained that where a conviction is sought to be based upon the testimony of a witness of exceptional reliability, the account should be capable of acceptance without hesitation and should remain consistent from the earliest version through the testimony before the court.",

                "Applying that standard, the Court found that the evidence in the present case did not meet the required level of reliability."
            ]
        },

        {
            title: "Previous Water Dispute Considered",

            content: [
                "The Court also considered the defence allegation of prior enmity between the two households.",

                "During cross-examination, the child's mother acknowledged the existence of a common water connection and a dispute between the households concerning water sharing.",

                "The Supreme Court held that, when considered alongside the contradictions in the prosecution evidence and the absence of supporting medical evidence, the previous dispute provided a basis for the defence contention that the complaint may have been motivated by hostility."
            ]
        },

        {
            title: "POCSO Presumptions Require Foundational Facts",

            content: [
                "A significant part of the judgment concerned the operation of Sections 29 and 30 of the POCSO Act.",

                "The Court stressed that these provisions create rebuttable presumptions and do not make the prosecution's allegations automatically true.",

                "Before the reverse burden can operate, the prosecution must first establish the foundational facts constituting the offence.",

                "The Court relied, among other authorities, upon the Bombay High Court's reasoning in Navin Dhaniram Baraiye v. State of Maharashtra (2018)."
            ]
        },

        {
            title: "Accused May Rebut Presumption On Preponderance Of Probabilities",

            content: [
                "The Court explained that an accused may rebut the statutory presumption on the standard of preponderance of probabilities.",

                "The accused may do so by exposing contradictions in prosecution witnesses' testimony, discrediting witnesses during cross-examination, identifying gaps in the prosecution case, relying upon conflicting medical or forensic evidence, or establishing a factual or statutory defence.",

                "The Court emphasised that the ultimate determination must be based upon the entire evidentiary record."
            ]
        },

        {
            title: "Ultimate Burden Remains On Prosecution",

            content: [
                "The Supreme Court distinguished the burden placed upon the accused under a reverse-burden provision from the prosecution's fundamental obligation to establish guilt.",

                "The prosecution continues to bear the original and ultimate burden of proving guilt beyond reasonable doubt.",

                "The Court relied upon the principles stated in Noor Aga v. State of Punjab (2008) and V.D. Jhingan v. State of Uttar Pradesh (1966).",

                "Accordingly, the burden resting upon the accused is not equivalent to the prosecution's burden. Once the accused successfully raises a probable defence or otherwise undermines the prosecution case, the prosecution must still establish guilt beyond reasonable doubt."
            ]
        },

        {
            title: "Presumption Cannot Override Evidence Favouring Accused",

            content: [
                "The Court referred to decisions including Gangadhar alias Gangaram v. State of Madhya Pradesh (2020) and Trilok Chand Jain v. State of Delhi (1975) while explaining the need for careful examination of foundational facts.",

                "It also relied upon Naresh Kumar alias Nitu v. State of Himachal Pradesh (2017) to reiterate that statutory presumptions cannot dilute the accused's right to a fair trial under Article 21 of the Constitution.",

                "The Court further referred to the principle in Kali Ram v. State of Himachal Pradesh (1973) concerning an acquittal where material on record reasonably supports a version consistent with the accused's innocence."
            ]
        },

        {
            title: "Courts Cannot Mechanically Apply POCSO Presumptions",

            content: [
                "The Supreme Court cautioned against treating the presumptions under the POCSO Act as a substitute for judicial scrutiny of the prosecution evidence.",

                "Courts must examine whether the prosecution has established the facts necessary to activate the statutory presumption and must assess the entire evidentiary record before reaching a conclusion.",

                "The Court observed that a presumption applied at an earlier stage of the proceedings can effectively disappear at the conclusion of trial if the accused successfully rebuts the prosecution case.",

                "The statutory presumption therefore does not operate to exclude evidence favourable to the accused."
            ]
        },

        {
            title: "Conviction Set Aside; Accused Acquitted",

            content: [
                "Applying these principles, the Supreme Court concluded that the prosecution had failed to establish guilt beyond reasonable doubt.",

                "The material contradictions, lack of corroboration from medical and forensic evidence, and the defence material concerning the prior water dispute collectively undermined the prosecution case.",

                "The Court accordingly allowed both appeals, set aside the Delhi High Court judgment and overturned the conviction and sentences under Section 363 IPC and Section 6 of the POCSO Act.",

                "The appellant was acquitted of both offences and directed to be released immediately if he was in custody, unless his detention was required in connection with another offence."
            ]
        }
    ],

    quote: {
        text:
            "The statutory presumption cannot operate to exclude evidence favourable to the accused.",
        author: "Supreme Court of India"
    },

    highlightsTitle: "Key Takeaways",

    highlights: [
        {
            title: "Foundational Facts Required",
            description:
                "Sections 29 and 30 of the POCSO Act operate only after the prosecution establishes the foundational facts necessary for the presumptions to arise."
        },

        {
            title: "Presumptions Are Rebuttable",
            description:
                "The statutory presumptions do not make the prosecution allegations automatically true and may be rebutted by the accused."
        },

        {
            title: "Prosecution Retains Ultimate Burden",
            description:
                "The prosecution continues to bear the ultimate burden of proving guilt beyond reasonable doubt."
        },

        {
            title: "Entire Evidence Must Be Examined",
            description:
                "Courts must consider witness testimony, contradictions, medical evidence, forensic material and defence evidence together."
        },

        {
            title: "Presumption Cannot Replace Proof",
            description:
                "A reverse-burden provision cannot be treated as a substitute for establishing the prosecution case through reliable evidence."
        },

        {
            title: "Conviction Set Aside",
            description:
                "The Supreme Court allowed the appeals, set aside the Delhi High Court judgment and acquitted the appellant."
        }
    ],

    legalSignificance:
        "The judgment explains the relationship between the reverse-burden provisions of the POCSO Act and the prosecution's fundamental burden of proof. Sections 29 and 30 create rebuttable presumptions, but their operation depends upon the prosecution first establishing the foundational facts of the alleged offence. The decision also reiterates that courts must evaluate the complete evidentiary record and cannot allow a statutory presumption to displace evidence that creates reasonable doubt or supports the defence.",

    caseDetails: {
        caseName:
            "Deepak in JC v. State Govt. of NCT Delhi",

        court: "Supreme Court of India",

        bench:
            "Justice Prashant Kumar Mishra & Justice N.V. Anjaria",

        decisionDate: "18 September 2026",

        citation: "2026 INSC 1008"
    },

    disclaimer:
        "This article provides an editorial summary of the Supreme Court judgment and is intended solely for informational and educational purposes. Readers should consult the official judgment and applicable statutory provisions for authoritative legal guidance."
  },
  {
    slug: "story-17",

    title:
        "Supreme Court Examines BCI’s Role In Legal Education, Seeks Response On Law Colleges And Transfer Of Assets To Trust",

    category: "Supreme Court",

    publishedAt: "2026-09-23T11:58:00+05:30",

    readTime: "9 min read",

    excerpt:
        "The Supreme Court has issued notice in a challenge concerning the Bar Council of India's statutory role in regulating legal education, its involvement in law colleges, and the transfer of assets belonging to the statutory body to a separate trust.",

    image: "/images/story17.png",

    sections: [
        {
            title: "Supreme Court Examines BCI's Statutory Role",

            content: [
                "The Supreme Court has issued notice in a challenge concerning the statutory role of the Bar Council of India in regulating legal education, its involvement in running law colleges, and the transfer of assets belonging to the statutory body to a separate trust.",

                "A Bench comprising Chief Justice Surya Kant, Justice Joymalya Bagchi and Justice V. Mohana is examining whether the BCI's statutory powers under the Advocates Act, 1961 extend beyond setting standards and regulatory oversight to direct operational control of law universities and colleges.",

                "The Court has sought the response of the Bar Council of India and directed that the matter be considered further."
            ]
        },

        {
            title: "Chief Justice Questions BCI's Role In Running Law Institutions",

            content: [
                "During the hearing, the Bench questioned the basis on which the BCI could exercise direct control over law universities and institutions.",

                "The Court indicated that it would first examine whether the BCI possesses statutory authority to regulate and control law universities and whether the issue requires consideration by a larger Bench.",

                "The question before the Court concerns the distinction between the BCI's role as a statutory regulator and the direct administration or operation of educational institutions."
            ]
        },

        {
            title: "Challenge To BCI-Controlled Law Colleges",

            content: [
                "The petitioner has challenged legislation concerning law colleges established in Goa and Andhra Pradesh, contending that the statutory framework gives the BCI extensive control over institutions that it is otherwise expected to regulate.",

                "According to the submissions recorded in the proceedings, the relevant enactments provide for the BCI to nominate 27 out of 35 members of the Executive Council of the concerned institutions.",

                "The petitioner argued that this arrangement places the regulator in a position of direct control over institutions whose legal education standards it is expected to oversee.",

                "The challenge raises questions concerning the constitutional and statutory validity of the institutional governance framework."
            ]
        },

        {
            title: "Scope Of Section 7 Of Advocates Act Considered",

            content: [
                "The Bench considered the statutory framework under Section 7(1)(h) of the Advocates Act, 1961, which concerns the BCI's functions relating to legal education and recognition of law degrees and institutions.",

                "The Court questioned whether the statutory scheme permits the BCI to move beyond laying down standards and exercising regulatory oversight into direct administration and operation of law schools.",

                "The distinction between establishing regulatory standards and exercising operational control over educational institutions was central to the questions raised during the hearing."
            ]
        },

        {
            title: "Transfer Of Approximately ₹39 Crore To Trust Questioned",

            content: [
                "Another issue before the Court concerns the transfer of assets of the BCI to a separate trust.",

                "During the hearing, the petitioner referred to a resolution concerning the BCI's earlier trust, established in 1974, and the transfer of approximately ₹39 crore to a new trust.",

                "The submissions also referred to a CBI inquiry concerning the transfer and correspondence in which information was sought from the BCI regarding the basis of the transaction and utilisation of the funds.",

                "The proceedings further raised questions concerning the constitution and management of the subsequent trust."
            ]
        },

        {
            title: "Court Questions Transfer Of Statutory Assets",

            content: [
                "Justice Joymalya Bagchi raised a separate issue concerning the legal status of assets belonging to the BCI as a statutory body.",

                "The Bench questioned whether assets of a continuing statutory entity could be transferred to another juristic entity, particularly one governed by trustees whose positions could otherwise continue independently of the statutory body.",

                "The Court indicated that the questions concerning the challenged legislation and the transfer of assets would require separate examination."
            ]
        },

        {
            title: "BCI Addresses Issue Of Lifetime Trusteeship",

            content: [
                "During the hearing, counsel appearing for the BCI addressed the concern concerning lifetime trusteeship.",

                "It was submitted that a subsequent BCI resolution had removed the concept of lifetime trusteeship.",

                "According to the submission, trusteeship is now intended to remain co-terminous with the concerned person's holding of an ex-officio position within the BCI rather than continuing indefinitely in an individual capacity."
            ]
        },

        {
            title: "Regulatory And Operational Functions In Question",

            content: [
                "The petitioner argued that the challenged enactments give the BCI substantial control over the executive councils of the institutions despite the trust being identified as the entity responsible for running the colleges.",

                "The submission was that the arrangement creates a structural overlap between regulatory and operational functions.",

                "The Court indicated that this issue would have to be examined alongside the broader question of whether the BCI possesses statutory authority to exercise the degree of institutional control alleged."
            ]
        },

        {
            title: "Earlier NALSAR Proceedings Referred To",

            content: [
                "During the hearing, reference was also made to an earlier dispute concerning BCI directives affecting the 2026 graduating batch of NALSAR University of Law.",

                "The Supreme Court had previously considered the extent of the BCI's statutory powers in relation to law students, including whether the Advocates Act conferred authority to impose disciplinary or punitive measures upon students.",

                "The reference was made in the context of the broader question concerning the limits of the BCI's statutory powers in legal education."
            ]
        },

        {
            title: "Notice Issued To Bar Council Of India",

            content: [
                "After considering the initial submissions, the Bench issued notice in the interlocutory applications and sought the response of the Bar Council of India.",

                "Notice was accepted on behalf of the BCI, while the presence of the Solicitor General for the Union of India was also recorded.",

                "The matter is to be listed for a more detailed hearing concerning the statutory scope of the BCI's role in legal education, governance of law institutions and the questions surrounding the transfer of statutory assets to a separate trust."
            ]
        }
    ],

    quote: {
        text:
            "Whether law school can be regulated? If that is answered, this is resolved. We'd like to examine whether BCI has power to control and regulate university/law college.",
        author: "Chief Justice Surya Kant"
    },

    highlightsTitle: "Key Takeaways",

    highlights: [
        {
            title: "BCI's Regulatory Authority Under Examination",
            description:
                "The Supreme Court is examining the extent to which the Advocates Act permits the BCI to regulate legal education and law institutions."
        },

        {
            title: "Regulation Versus Administration",
            description:
                "The proceedings raise a distinction between prescribing educational standards and directly controlling or administering law colleges and universities."
        },

        {
            title: "Law College Governance Challenged",
            description:
                "The petition questions statutory arrangements under which the BCI is given substantial representation in the executive councils of certain institutions."
        },

        {
            title: "Trust Asset Transfer Questioned",
            description:
                "The Court is also examining questions concerning the transfer of assets belonging to the statutory body to a separate trust."
        },

        {
            title: "Notice Issued",
            description:
                "The Supreme Court has sought the BCI's response, with the matter to be considered further."
        }
    ],

    legalSignificance:
        "The proceedings raise a broader question concerning the institutional boundaries of a statutory professional regulator in the field of legal education. The Supreme Court is examining whether the BCI's functions under the Advocates Act, 1961 extend from prescribing standards and recognising institutions to directly administering law colleges and universities. The case also raises separate questions concerning the legal character and transfer of assets belonging to a statutory body.",

    caseDetails: {
        caseName:
            "Girish Mittal v. Bar Council of India & Ors.",

        court: "Supreme Court of India",

        bench:
            "Chief Justice Surya Kant, Justice Joymalya Bagchi & Justice V. Mohana",

        decisionDate: "23 September 2026",

        caseNumber: "W.P.(C) No. 1115/2026"
    },

    disclaimer:
        "This article provides an editorial summary of the Supreme Court proceedings and is intended solely for informational and educational purposes. The observations made during the hearing and the issues raised by the Court do not constitute a final determination of the questions before it. Readers should consult the official court record and applicable statutory provisions for authoritative legal information."
  },
  {
    slug: "story-18",

    title:
        "Supreme Court Takes Suo Motu Cognizance Of Patna HC Remarks On Attempt To Rape, Issues Notice To Accused",

    category: "Supreme Court",

    publishedAt: "2026-09-23T13:45:00+05:30",

    readTime: "8 min read",

    excerpt:
        "The Supreme Court has taken suo motu cognizance of observations made by the Patna High Court while modifying an accused's conviction for attempted rape to one for outraging the modesty of a woman, and has issued notice to the accused.",

    image: "/images/story18.png",

    sections: [
        {
            title: "Supreme Court Takes Suo Motu Cognizance",

            content: [
                "The Supreme Court has taken suo motu cognizance of observations made by the Patna High Court in a judgment modifying an accused's conviction for attempted rape to one for outraging the modesty of a woman.",

                "A Bench comprising Chief Justice of India Surya Kant, Justice Joymalya Bagchi and Justice V. Mohana observed that certain remarks in the High Court judgment were ‘offending’.",

                "The Supreme Court, however, made it clear that any interference with those observations would be considered only after the accused is given an opportunity to be heard.",

                "The Court therefore directed that notice be served upon the accused through the local police."
            ]
        },

        {
            title: "Patna High Court Had Modified Conviction",

            content: [
                "The proceedings before the Supreme Court arise from an order dated July 9, 2026 passed by the Patna High Court in Criminal Appeal (SJ) No. 775 of 2013.",

                "The High Court had set aside the accused's conviction under Section 376 read with Section 511 of the Indian Penal Code and instead found the evidence sufficient to establish an offence under Section 354 IPC.",

                "The High Court concluded that the prosecution had established conduct amounting to outraging the modesty of a woman but had not sufficiently established an attempt to commit rape."
            ]
        },

        {
            title: "Supreme Court Flags High Court Observations",

            content: [
                "During the Supreme Court hearing, Chief Justice Surya Kant observed that there were certain ‘offending observations’ in the Patna High Court judgment.",

                "The Bench nevertheless stated that it could consider setting aside those observations only after hearing the accused.",

                "The Advocate General for Bihar, S.D. Sanjay, appeared for the State.",

                "The Supreme Court has therefore initiated a separate proceeding concerning the observations while preserving the accused's opportunity to respond."
            ]
        },

        {
            title: "Prosecution Alleged Confinement And Sexual Assault",

            content: [
                "The prosecution case arose from an incident alleged to have taken place at a photographic studio.",

                "According to the prosecution, the victim had accompanied her father to the accused's studio to have her photograph taken.",

                "After taking the photograph, the accused allegedly asked the victim's father to enter the courtyard to view the photograph on a computer.",

                "The prosecution alleged that after the father left, the accused bolted the studio door from inside, undressed himself and attempted to remove the victim's lower clothing with the intention of sexually assaulting her.",

                "The victim's screams allegedly alerted her father, who returned to the studio, forced the door open and confronted the accused. The accused allegedly pushed him aside and fled as people from the locality gathered."
            ]
        },

        {
            title: "Trial Court Had Convicted Accused",

            content: [
                "Following investigation, the police filed a chargesheet and the trial court convicted the accused for attempted rape and wrongful confinement.",

                "The conviction under Section 376 read with Section 511 IPC was subsequently challenged before the Patna High Court.",

                "The High Court examined whether the evidence established the necessary ingredients of an attempt to commit rape or instead established the lesser offence under Section 354 IPC."
            ]
        },

        {
            title: "Patna HC Distinguished Attempt To Rape From Outraging Modesty",

            content: [
                "The Patna High Court found that the prosecution had established the ingredients of Section 354 IPC.",

                "Justice Purnendu Singh observed that the accused had used criminal force by confining the victim inside the studio, closing the door, attempting to remove her salwar and pressing her chest.",

                "The High Court held that these acts demonstrated an intention, or at least knowledge, that the conduct was likely to outrage the woman's modesty.",

                "However, the Court distinguished the offence under Section 354 IPC from an attempt to commit rape under Section 376 read with Section 511 IPC.",

                "The High Court reasoned that the prosecution had not established a physical or overt act demonstrating a sufficiently clear progression towards penetration."
            ]
        },

        {
            title: "Victim's Testimony Also Considered",

            content: [
                "The High Court noted that the testimony of a victim of sexual assault can, in an appropriate case, constitute the basis for conviction without independent corroboration.",

                "It nevertheless stated that where the prosecution relies upon the victim as a ‘sterling witness’, her testimony must satisfy a high degree of consistency and should not suffer from material deficiencies affecting its reliability.",

                "On the evidence before it, the High Court concluded that the accused's conduct was sufficient to establish criminal force and an offence under Section 354 IPC, but not the more serious charge of attempted rape."
            ]
        },

        {
            title: "Custody And Consequential Relief",

            content: [
                "The High Court noted that the accused had already spent approximately three and a half months in judicial custody.",

                "After modifying the conviction, the High Court granted the consequential relief arising from its finding that the prosecution had established an offence under Section 354 IPC rather than attempted rape."
            ]
        },

        {
            title: "Supreme Court To Examine High Court Observations",

            content: [
                "The Supreme Court has now initiated proceedings concerning the July 9, 2026 judgment.",

                "The Bench indicated that although it had concerns regarding certain observations in the High Court judgment, it would consider setting them aside only after giving the accused an opportunity of being heard.",

                "The matter will therefore be taken up again after service of notice on the accused."
            ]
        }
    ],

    quote: {
        text:
            "There are some offending observations in the judgment passed by the High Court. But we'll be able to set aside only after hearing this accused.",
        author: "Chief Justice of India Surya Kant"
    },

    highlightsTitle: "Key Takeaways",

    highlights: [
        {
            title: "Suo Motu Proceedings Initiated",
            description:
                "The Supreme Court has initiated proceedings concerning observations made in the Patna High Court's July 9, 2026 judgment."
        },

        {
            title: "Notice Issued To Accused",
            description:
                "The Court directed that notice be served upon the accused before considering any interference with the High Court's observations."
        },

        {
            title: "High Court Modified Conviction",
            description:
                "The Patna High Court had modified the conviction from attempted rape under Section 376 read with Section 511 IPC to an offence under Section 354 IPC."
        },

        {
            title: "Attempt And Outraging Modesty Distinguished",
            description:
                "The High Court held that the prosecution established criminal force and conduct amounting to outraging modesty but did not establish the necessary progression towards penetration."
        },

        {
            title: "Matter Remains Pending",
            description:
                "The Supreme Court has not yet finally determined whether the challenged observations should be set aside."
        }
    ],

    legalSignificance:
        "The proceedings place the judicial observations made in a sexual-offence judgment under separate scrutiny by the Supreme Court. The Court has expressly preserved the accused's opportunity to be heard before considering any interference with the Patna High Court's remarks. The underlying proceedings also involve the distinction between an attempt to commit rape and the offence of outraging the modesty of a woman under the IPC.",

    caseDetails: {
        caseName:
            "In Re: Order Dated 09.07.2026 Passed By The High Court Of Judicature At Patna In Criminal Appeal (SJ) No. 775/2013 And Ancillary Issues",

        court: "Supreme Court of India",

        bench:
            "Chief Justice Surya Kant, Justice Joymalya Bagchi & Justice V. Mohana",

        decisionDate: "23 September 2026",

        caseNumber:
            "Criminal Appeal (SJ) No. 775 of 2013 — Patna High Court proceeding"
    },

    disclaimer:
        "This article provides an editorial summary of the Supreme Court proceedings and the underlying Patna High Court judgment and is intended solely for informational and educational purposes. The Supreme Court proceedings remain pending and the observations discussed do not constitute a final determination by the Supreme Court."
  }, 
  {
    slug: "story-19",

    title:
        "Delhi High Court: Victims In Rape Cases Must Get Opportunity To Participate In Bail Proceedings",

    category: "Delhi High Court",

    publishedAt: "2026-09-30T20:30:00+05:30",

    readTime: "8 min read",

    excerpt:
        "The Delhi High Court has held that a victim who sets the criminal law in motion through a complaint under Section 376 IPC or Section 69 BNS must be given an opportunity to participate in criminal proceedings, including proceedings concerning regular bail.",

    image: "/images/story19.png",

    sections: [
        {
            title: "Delhi High Court Sets Aside Bail Order",

            content: [
                "The Delhi High Court has held that a victim who sets the criminal law in motion by filing a complaint under Section 376 of the Indian Penal Code or Section 69 of the Bharatiya Nyaya Sanhita must be given an opportunity to participate at every stage of the criminal proceedings, including when the accused seeks regular bail.",

                "Justice Saurabh Banerjee was hearing a petition under Sections 483(3) and 528 of the Bharatiya Nagarik Suraksha Sanhita, 2023 seeking to set aside an order granting regular bail to the accused.",

                "The Court found that the prosecutrix had not been given notice or an opportunity to participate before the bail application was considered and consequently set aside the Trial Court's bail order."
            ]
        },

        {
            title: "Victim Entitled To Participate In Proceedings",

            content: [
                "The High Court held that a victim who sets the State machinery in motion by filing a complaint under Section 376 IPC or Section 69 BNS is entitled to an opportunity to participate at all stages of the criminal proceedings.",

                "The Court considered the victim's participation particularly in the context of the accused's application for regular bail.",

                "The finding was based on the statutory framework governing notice and participation of the informant or an authorised representative during bail proceedings."
            ]
        },

        {
            title: "Case Originated From Alleged False Promise Of Marriage",

            content: [
                "The FIR was registered on the complaint of the prosecutrix while she was lodged in Mandoli Jail in connection with another FIR.",

                "According to the allegations, the accused, who was her neighbour, had established physical relations with her on several occasions on an alleged false promise of marriage.",

                "The prosecutrix further alleged that the accused's fiancée and her family had threatened and assaulted her.",

                "She also alleged that she had been falsely implicated in a case concerning an allegation that she had thrown acid at the accused's fiancée during a physical altercation."
            ]
        },

        {
            title: "Accused Arrested; Trial Court Granted Bail",

            content: [
                "The statement of the prosecutrix was subsequently recorded, following which the accused was apprehended and arrested.",

                "The Trial Court later granted the accused regular bail.",

                "The prosecutrix challenged the bail order before the Delhi High Court, principally contending that she had not been given an opportunity to participate in the bail proceedings."
            ]
        },

        {
            title: "Statutory Framework For Victim Participation",

            content: [
                "The High Court examined the statutory framework governing the presence of an informant or an authorised representative during bail proceedings.",

                "The Court referred to Section 439(1A) of the Code of Criminal Procedure, 1973, which governs the presence of the informant or a person authorised by the informant during specified bail proceedings.",

                "The provision makes such participation obligatory in cases involving Sections 376(3), 376AB, 376DA and 376DB IPC.",

                "The Court further noted that the corresponding provision under the BNSS is Section 483(2), which is pari materia with Section 439(1A) CrPC."
            ]
        },

        {
            title: "Delhi High Court Practice Direction Also Considered",

            content: [
                "The Court referred to Practice Direction No. 67/Rules/DHC dated September 24, 2019.",

                "The Practice Direction prescribes the procedure by which the Investigating Officer is required to inform the informant or a person authorised by her about the filing of a bail application by the accused.",

                "The Court considered this framework while examining whether the prosecutrix had been afforded the required opportunity before the Trial Court considered the accused's bail application."
            ]
        },

        {
            title: "Supreme Court's Jagjeet Singh Judgment Relied Upon",

            content: [
                "The High Court relied upon the Supreme Court's decision in Jagjeet Singh v. Ashish Mishra (2022), concerning the rights of victims in criminal proceedings.",

                "The Court also referred to its earlier decision in Ms P v. State (NCT of Delhi) & Anr. (2024).",

                "In that matter, the Delhi High Court had cancelled regular bail granted to an accused in a Section 376 IPC case because the prosecutrix had neither been served with a copy of the bail application nor given an opportunity to remain present during its hearing.",

                "Applying the same principle, the Court held that the prosecutrix in the present matter was entitled to participate in the bail proceedings."
            ]
        },

        {
            title: "Three-Day Bail Order Set Aside",

            content: [
                "The High Court noted that the accused had been granted regular bail within three days despite the prosecutrix not having been given notice or an opportunity to participate.",

                "The Court held that the circumstances warranted interference with the bail order.",

                "It accordingly set aside the order and remanded the bail application to the Trial Court for fresh consideration after giving the prosecutrix the required opportunity of participation."
            ]
        },

        {
            title: "Accused Not To Be Re-Arrested",

            content: [
                "The High Court clarified that the accused would not be re-arrested merely because the existing bail order had been set aside.",

                "The Court explained that the interference with the impugned order was based on the Trial Court's failure to issue notice to the prosecutrix and provide her an opportunity to participate.",

                "The accused's bail application would therefore have to be freshly adjudicated by the Trial Court in accordance with law."
            ]
        }
    ],

    quote: {
        text:
            "Any victim like the prosecutrix herein who set the state machinery in motion by filing a complaint under Section 376 IPC/Section 69 BNS against the accused, is to be given an opportunity of participating at all stage(s) of the criminal proceedings.",
        author: "Delhi High Court"
    },

    highlightsTitle: "Key Takeaways",

    highlights: [
        {
            title: "Victim Participation In Bail",
            description:
                "A prosecutrix who sets the criminal law in motion must be given an opportunity to participate in relevant criminal proceedings, including regular bail proceedings."
        },

        {
            title: "Notice Required",
            description:
                "The Trial Court's failure to provide the prosecutrix notice and an opportunity to participate resulted in the bail order being set aside."
        },

        {
            title: "BNSS Section 483(2)",
            description:
                "The High Court noted that Section 483(2) BNSS corresponds to Section 439(1A) CrPC concerning participation of the informant or authorised representative in specified bail proceedings."
        },

        {
            title: "Supreme Court Precedent Applied",
            description:
                "The Court relied upon Jagjeet Singh v. Ashish Mishra and its earlier decision in Ms P v. State (NCT of Delhi) & Anr."
        },

        {
            title: "Fresh Bail Consideration",
            description:
                "The bail application was remanded to the Trial Court for fresh consideration after providing the prosecutrix the required opportunity of participation."
        },

        {
            title: "No Automatic Re-Arrest",
            description:
                "The accused was not to be re-arrested merely because the earlier bail order had been set aside."
        }
    ],

    legalSignificance:
        "The judgment reinforces the procedural right of a victim in specified sexual-offence proceedings to participate when the accused seeks bail. It emphasises that the opportunity to be heard must be provided before the bail application is adjudicated and demonstrates that failure to follow the applicable procedural safeguards can result in the bail order being set aside and the application being reconsidered.",

    caseDetails: {
        caseName:
            "Ms G v. State NCT of Delhi and Anr.",

        court: "Delhi High Court",

        bench: "Justice Saurabh Banerjee",

        decisionDate: "30 September 2026",

        citation: "2026:DHC:8405"
    },

    disclaimer:
        "This article provides an editorial summary of the Delhi High Court judgment and is intended solely for informational and educational purposes. Readers should consult the official judgment and applicable statutory provisions for authoritative legal guidance."
  }, 
  {
    slug: "story-20",
    title:
        "Karnataka High Court: NEET-UG NRI Quota Is Unreserved, Cannot Be Combined With OBC Reservation",
    category: "Karnataka High Court",
    publishedAt: "2026-09-30T20:00:00+05:30",
    readTime: "8 min read",
    excerpt:
        "The Karnataka High Court has held that the 15% NRI quota in NEET-UG counselling operates as a separate, unreserved category and cannot be combined with OBC reservation benefits.",
    
        image: "/images/story20.png",

    sections: [
        {
            title: "Candidate Sought To Combine NRI Sponsorship With OBC Status",
            content: [
                "The petitioner had participated in counselling for undergraduate medical courses through NEET-UG.",
                "She claimed OBC non-creamy layer status under the State's 2A category and had also sought consideration under the NRI-sponsored category on the basis of sponsorship by her paternal aunt.",
                "The petitioner sought a declaration that her OBC status, which she claimed arose from her birth and statutory certification, continued to remain available notwithstanding her application under the NRI-sponsored category.",
                "She also sought permission to participate in the remaining counselling rounds under the NRI-sponsored category and challenged the application of a Medical Counselling Committee notice to her.",
                "Her contention was that treating her as a General-category candidate merely because she had opted for the NRI quota deprived her of the OBC reservation to which she was otherwise entitled."
            ]
        },
        {
            title: "NRI Quota Treated As Unreserved Category",
            content: [
                "The High Court rejected the contention that social-category reservations could operate within the NRI quota.",
                "The Bench observed that the NRI quota is a separate quota and that 15% of the seats are reserved for NRIs.",
                "The Court noted that the applicable admission brochure specifically provides that NRI candidates can be shown seats under the NRI category as well as General seats, but also stipulates that a candidate can opt for only one type of reservation.",
                "The Court referred to Question 36 of the NEET-UG (MBBS/BDS/B.Sc. Nursing) Counselling 2026 Information Bulletin and Counselling Scheme, which provides that NRI/OCI/PIO candidates will be shown seats reserved for the NRI category and General Seats of All India Quota and seats of Deemed Universities, while permitting a candidate to opt for only one type of reservation.",
                "According to the Bench, the express terms of the counselling framework did not permit the petitioner to simultaneously claim the NRI quota and OBC reservation."
            ]
        },
        {
            title: "Court Declines To Create 'NRI-OBC' Category",
            content: [
                "The Court noted that the petition was essentially based on the proposition that reservation for OBC or another social category should also be made available within the NRI quota.",
                "The Bench rejected that interpretation, observing that the petitioner was seeking to enter an 'NRI-OBC' category that was not contemplated by the notified counselling scheme.",
                "The Court observed that the submission was noted only to be rejected.",
                "It further held that the NRI quota was an independent 15% category and that the applicable rules treated it as unreserved.",
                "Consequently, the Court declined to read an additional OBC reservation into the NRI category."
            ]
        },
        {
            title: "Petitioner Also Failed To Meet NRI Qualifying Threshold",
            content: [
                "The High Court further noted that the petitioner had obtained 48.33% marks and had not crossed the qualifying threshold required for consideration under the NRI quota.",
                "The Bench held that this deficiency could not be overcome by asking the Court to interpret the counselling scheme as permitting OBC reservation within the NRI quota.",
                "Thus, the petitioner's case faced two separate difficulties: the counselling scheme did not provide for an NRI-OBC category, and she had not satisfied the applicable qualifying requirement for consideration under the NRI quota."
            ]
        },
        {
            title: "Writ Petition Dismissed",
            content: [
                "The High Court ultimately held that a candidate could not simultaneously claim the benefits of the NRI quota and OBC reservation under the applicable NEET-UG counselling framework.",
                "Finding no basis to introduce an NRI-OBC category that was absent from the notified scheme, the Bench rejected the writ petition."
            ]
        }
    ],

    quote: {
        text:
            "NRI/OCI/PIO candidates will be shown seats reserved for NRI category and General Seats of All India Quota and Seats of Deemed Universities. One Candidate can only opt for one type of reservation.",
        author: "NEET-UG (MBBS/BDS/B.Sc. Nursing) Counselling 2026 Information Bulletin and Counselling Scheme"
    },

    highlightsTitle: "Key Takeaways",

    highlights: [
        {
            title: "NRI Quota Is Separate",
            description:
                "The Karnataka High Court treated the 15% NRI quota as a separate category under the applicable NEET-UG counselling framework."
        },
        {
            title: "No NRI-OBC Category",
            description:
                "The notified counselling scheme did not contemplate combining NRI sponsorship with OBC reservation."
        },
        {
            title: "One Type Of Reservation",
            description:
                "Question 36 of the NEET-UG Counselling 2026 scheme states that a candidate can opt for only one type of reservation."
        },
        {
            title: "48.33% Marks",
            description:
                "The petitioner had obtained 48.33% marks and, according to the Court, had not crossed the applicable qualifying threshold for consideration under the NRI quota."
        },
        {
            title: "OBC Reservation Not Combined",
            description:
                "The Court declined to permit OBC reservation to operate simultaneously with the NRI quota."
        },
        {
            title: "Writ Petition Rejected",
            description:
                "The Court rejected the petition and declined to recognise an NRI-OBC category outside the notified counselling scheme."
        }
    ],

    legalSignificance:
        "The judgment addresses the interaction between the NRI quota and socially reserved categories in NEET-UG counselling. The Court's reasoning, as presented in the judgment, turns on the notified counselling framework permitting candidates to opt for only one type of reservation and not providing for an NRI-OBC category.",

    caseDetails: {
        caseName: "Juhi v. Union of India & Others",
        court: "Karnataka High Court",
        bench: "Justice M. Nagaprasanna and Justice Hema Kulkarni",
        decisionDate: "30 September 2026",
        citation: "2026:KHC-D:14973-DB"
    },

    disclaimer:
        "This article provides an editorial summary of the Karnataka High Court judgment and applicable NEET-UG counselling provisions and is intended solely for informational and educational purposes. Readers should consult the official judgment, counselling bulletin and applicable regulations for authoritative legal guidance."
  },
  
  {
    slug: "story-21",

    title:
      "Supreme Court To Examine Challenge To 50% Seat Expansion Linked With Women's Reservation",

    category: "Supreme Court",

    publishedAt: "2026-12-15T09:00:00+05:30",

    readTime: "6 min read",

    excerpt:
      "The Supreme Court has agreed to hear a petition challenging the mandatory 50% expansion of the Lok Sabha and State Legislative Assemblies linked to the implementation of one-third reservation for women. The petitioner argues that women's reservation can be implemented within the existing strength of legislative bodies.",

    image: "/images/story21.png",

    featured: true,

    sections: [
      {
        title: "Background",

        content: [
          "The Supreme Court has agreed to hear a petition challenging the constitutional amendments and delimitation legislation that mandate a 50% increase in the strength of the Lok Sabha and State Legislative Assemblies for implementing one-third reservation for women.",

          "The petitioner, while supporting women's reservation in Parliament and State Assemblies, has questioned whether increasing the number of legislative seats can be made a mandatory condition for implementing the reservation.",

          "The matter was mentioned before the Supreme Court on December 15, 2026. Following the mention, the Court agreed to list it for hearing on January 6, 2027, after reopening following the winter vacation."
        ]
      },

      {
        title: "Challenge Directed Against Compulsory Expansion Of Legislative Bodies",

        content: [
          "The writ petition has been filed under Article 32 of the Constitution by advocate Priyanka Dwivedi.",

          "It challenges the relevant provisions of the Constitution (One Hundred and Seventh Amendment) Act, 2026, and the Delimitation Act, 2026, insofar as they make a 50% increase in legislative seats necessary for implementing women's reservation.",

          "The petitioner has specifically questioned the proviso to Article 334A, as substituted by the 107th Constitutional Amendment, which provides for a 50% increase in the seats allocated to each State and Union Territory in the Lok Sabha, as well as the total strength of State Legislative Assemblies.",

          "The petition also challenges amendments to Articles 81 and 170, which increase the maximum permissible strength of the Lok Sabha from 550 to 850 and that of State Legislative Assemblies from 500 to 650.",

          "Section 10 of the Delimitation Act, 2026, which provides for the 50% increase in seats, has also been questioned."
        ]
      },

      {
        title: "Petitioner Says Women's Reservation Can Be Implemented Within Existing Strength",

        content: [
          "The central argument is that reservation and enlargement of legislative bodies are two distinct constitutional concepts.",

          "According to the petitioner, reservation determines who can contest or occupy particular seats, whereas enlargement concerns the total number of representatives in a legislative institution.",

          "The plea argues that one-third of the existing 543 elected Lok Sabha seats would amount to approximately 181 seats. Therefore, women's reservation could be implemented within the existing strength of the House without increasing the total number of seats.",

          "The petitioner seeks a declaration that Articles 330A and 332A, which provide for one-third reservation for women in the Lok Sabha and State Legislative Assemblies, along with Article 334A, should be implemented without making the proposed expansion a prerequisite."
        ]
      },

      {
        title: "Challenge Raises Concerns Over Federal Balance",

        content: [
          "The petition also raises concerns about the constitutional implications of increasing the strength of the Lok Sabha while leaving the Rajya Sabha's strength unchanged.",

          "It contends that increasing the elected strength of the Lok Sabha from 543 to approximately 815 would alter the numerical relationship between the two Houses.",

          "According to the plea, the existing Lok Sabha-Rajya Sabha ratio of approximately 2.2:1 would change to around 3.3:1. This, the petitioner argues, could affect the balance between the Houses, including their participation in joint sittings under Article 108 of the Constitution.",

          "The petition further points out that the permissible strength of the Union Council of Ministers is linked to the strength of the Lok Sabha under Article 75(1A). Consequently, the proposed expansion could increase the permissible size of the Council of Ministers from 81 to 122.",

          "The petitioner has argued that these changes have implications for federalism, representative democracy and the constitutional balance between the two Houses of Parliament."
        ]
      },

      {
        title: "Questions Raised Over Census Basis And Financial Implications",

        content: [
          "Another issue raised in the petition concerns the continued reliance on the 1971 Census for allocation of seats among States until 2051, while the latest published census figures, namely the 2011 Census, are to be used for drawing constituencies.",

          "The petitioner has also questioned the financial implications of increasing the number of elected representatives.",

          "According to the plea, additional members would require expenditure towards salaries, allowances, accommodation, office facilities and staff. Similar recurring expenditure would arise for States following the expansion of their Legislative Assemblies.",

          "The petitioner argues that such additional expenditure is not necessary for implementing women's reservation, which could instead be accommodated within the existing strength of legislative bodies."
        ]
      },

      {
        title: "Supreme Court Fixes January 6 For Hearing",

        content: [
          "Senior Advocate Vikas Singh mentioned the matter before the Bench of the Chief Justice of India and sought an early hearing.",

          "He submitted that the women's reservation legislation had already been passed in 2023 and questioned the need to delay its implementation until the proposed expansion of legislative seats.",

          "During the exchange, Justice Joymalya Bagchi remarked: “We are not the third chamber of the Parliament.”",

          "When the petitioner's counsel referred to the Supreme Court's power of judicial review, Justice Bagchi observed that judicial review of a constitutional amendment is limited.",

          "CJI Surya Kant indicated that the matter could be taken up after the Court reopened in January and agreed to list it on January 6, 2027.",

          "The petition therefore seeks judicial examination of the requirement of increasing legislative strength, without challenging the objective of providing one-third reservation to women."
        ]
      }
    ],

    quote: {
      text: "We are not the third chamber of the Parliament.",
      author: "Justice Joymalya Bagchi"
    },

    highlightsTitle: "Key Highlights",

    highlights: [
      {
        title: "Constitutional Challenge",
        description:
          "The petition challenges the Constitution (107th Amendment) Act, 2026, and the Delimitation Act, 2026, over the mandatory 50% increase in legislative seats."
      },
      {
        title: "Existing Strength",
        description:
          "The petitioner argues that one-third reservation for women can be implemented within the existing 543 elected Lok Sabha seats."
      },
      {
        title: "Federal Balance",
        description:
          "The plea raises concerns over the changing numerical relationship between the Lok Sabha and Rajya Sabha and its implications for joint sittings."
      },
      {
        title: "Financial Implications",
        description:
          "The petition questions the additional expenditure on salaries, allowances, accommodation and staff resulting from expanding legislative bodies."
      },
      {
        title: "Next Hearing",
        description:
          "The Supreme Court has agreed to list the matter for hearing on January 6, 2027."
      }
    ],

    legalSignificance:
      "The petition raises important constitutional questions concerning the relationship between women's reservation and the expansion of legislative bodies. It seeks judicial examination of whether increasing legislative strength can be made a compulsory condition for implementing reservation, while also questioning the potential implications for federalism, parliamentary balance and public expenditure.",

    caseDetails: {
      caseName: "Priyanka Dwivedi v. Union of India",

      court: "Supreme Court of India",

      bench: "Chief Justice of India Surya Kant and Justice Joymalya Bagchi",

      decisionDate: "15 December 2026",

      caseNumber: "Writ Petition under Article 32 of the Constitution",

      disclaimer:
        "The petition challenges provisions of the Constitution (One Hundred and Seventh Amendment) Act, 2026, and the Delimitation Act, 2026."
    },

    disclaimer:
      "This article is intended solely for informational purposes and summarises the petition and proceedings before the Supreme Court. The matter is pending consideration, and the issues raised represent the petitioner's arguments and not findings of the Court. Readers should refer to the original court documents and proceedings for complete details."
  },

  {
    slug: "story-22",

    title:
      "Supreme Court Directs Action Against 198 Tanneries In Tamil Nadu Over Continued Palar River Pollution",

    category: "Supreme Court",

    publishedAt: "2026-12-14T09:00:00+05:30",

    readTime: "6 min read",

    excerpt:
      "The Supreme Court has directed the Tamil Nadu Pollution Control Board to issue closure notices to 198 tanneries in Vellore district over continued discharge of untreated effluents into the Palar River. The Court has also ordered fresh inspections and sought accountability from pollution control authorities.",

    image: "/images/story22.png",

    sections: [
      {
        title: "Supreme Court Questions Pollution Board's Failure To Enforce Its Directions",

        content: [
          "The Supreme Court has strongly criticised the Tamil Nadu Pollution Control Board (TNPCB) over its failure to prevent the continued discharge of untreated industrial effluents into the Palar River in Vellore district.",

          "The matter came before a Bench comprising Justice J.B. Pardiwala and Justice K. Vinod Chandran after an Environmental Audit Committee (EAC) submitted a report indicating that tanneries continued to discharge untreated effluents into the river despite earlier directions issued by the Supreme Court.",

          "Taking note of the report, Justice Pardiwala sought an explanation from the Tamil Nadu Pollution Control Board.",

          "The Court expressed displeasure over the Board's apparent failure to ensure compliance with environmental requirements, despite having the statutory authority and resources to take corrective measures.",

          "Justice Pardiwala orally remarked: “Disgusting. Absolutely disgusting. Thoroughly useless people. This board has no regards to the rule of law. It reeks of corruption in the board which leads to laxity.”",

          "The Judge further criticised the lack of willingness to enforce environmental regulations, observing that the authorities had the power and means to act but lacked the necessary political will."
        ]
      },

      {
        title: "Notices For Closure Of 198 Tanneries Directed",

        content: [
          "The Supreme Court directed the Tamil Nadu Pollution Control Board to immediately take steps to address the deficiencies identified in the Environmental Audit Committee's report.",

          "The Board was specifically directed to issue notices for the closure of 198 tanneries in Vellore district.",

          "The Court made it clear that the affected units should not be permitted to reopen until they complied with the applicable environmental norms.",

          "The Bench further warned that if the deficiencies identified by the Committee, particularly those relating to the functioning of illegal tanneries, were not addressed within two weeks, it would consider passing further appropriate orders.",

          "The Court stated: “We make it clear that if the deficiencies as pointed out by the Committee with regards to the functioning of illegal tanneries are not taken care of within a period of 2 weeks, we shall proceed to pass further appropriate orders.”"
        ]
      },

      {
        title: "Environmental Audit Committee Asked To Conduct Fresh Inspection",

        content: [
          "The Bench also directed the Environmental Audit Committee to carry out another detailed inspection and submit a fresh report to the Court.",

          "The purpose of the inspection is to verify whether the authorities and the concerned industries have complied with the Supreme Court's earlier directions.",

          "The Tamil Nadu Pollution Control Board was directed to coordinate with the Committee during the exercise.",

          "The Court also required the Board's Chairperson to remain present on the next date of hearing.",

          "Justice Pardiwala emphasised that the Board must begin implementing the directions immediately and asked the Chairperson to report the steps taken towards compliance."
        ]
      },

      {
        title: "Supreme Court's Earlier Directions On Palar River Pollution",

        content: [
          "The present proceedings form part of the Supreme Court's continuing monitoring of environmental damage caused by tannery operations in Vellore.",

          "In January 2025, the Supreme Court had issued comprehensive directions concerning pollution of the Palar River and surrounding areas.",

          "In that earlier decision, the Court noted that the discharge of untreated or partially treated effluents had caused serious damage to water bodies, groundwater and agricultural land, adversely affecting farmers, local residents and tannery workers.",

          "The Court had invoked the polluter pays principle and directed the State Government to compensate affected families and individuals, with liberty to recover the amounts from the polluting industries.",

          "It had also directed the constitution of an expert committee to assess ecological damage, recommend remedial measures and oversee their implementation.",

          "Other directions included inspection of tannery units, coordination between State and Central Pollution Control Boards, assessment of effluent standards and measures for restoring the Palar River.",

          "The Court had characterised the directions as a continuing mandamus, keeping the matter open for periodic monitoring of compliance."
        ]
      },

      {
        title: "Court Seeks Accountability From Pollution Control Authorities",

        content: [
          "The latest directions reflect the Supreme Court's concern that the earlier environmental safeguards and monitoring measures have not resulted in adequate compliance.",

          "By directing closure notices against 198 tanneries, requiring fresh inspections and insisting on the presence of the Board's Chairperson, the Court has sought to ensure that its environmental directions are implemented on the ground.",

          "The matter will be considered again after the Environmental Audit Committee submits its fresh report and the Pollution Control Board apprises the Court of the action taken."
        ]
      }
    ],

    quote: {
      text:
        "We make it clear that if the deficiencies as pointed out by the Committee with regards to the functioning of illegal tanneries are not taken care of within a period of 2 weeks, we shall proceed to pass further appropriate orders.",
      author: "Supreme Court of India"
    },

    highlightsTitle: "Key Highlights",

    highlights: [
      {
        title: "198 Tanneries",
        description:
          "TNPCB directed to issue closure notices to 198 tanneries in Vellore district over continued pollution of the Palar River."
      },
      {
        title: "Reopening Restricted",
        description:
          "Affected units cannot resume operations until they comply with applicable environmental standards."
      },
      {
        title: "Fresh Inspection",
        description:
          "The Environmental Audit Committee has been directed to conduct another detailed inspection and submit a fresh report."
      },
      {
        title: "Two-Week Deadline",
        description:
          "The Court warned that further orders may follow if identified deficiencies are not addressed within two weeks."
      },
      {
        title: "Accountability Of TNPCB",
        description:
          "The Board's Chairperson must remain present at the next hearing and report the action taken."
      }
    ],

    legalSignificance:
      "The proceedings reinforce the Supreme Court's continuing oversight of environmental compliance and the enforcement responsibilities of pollution control authorities. The directions highlight the application of the polluter pays principle, the importance of environmental audits and the need for effective implementation of judicial orders to protect rivers, groundwater, agricultural land and affected communities.",

    caseDetails: {
      caseName:
        "Vellore District Environment Monitoring Committee, represented by its Secretary Mr. R. Rajendran v. State of Tamil Nadu & Others",

      court: "Supreme Court of India",

      bench: "Justice J.B. Pardiwala and Justice K. Vinod Chandran",

      decisionDate: "14 December 2026",

      caseNumber: "SLP (Civil) Nos. 23633–23634 of 2010 and connected matters",

      disclaimer:
        "The proceedings concern continued tannery pollution affecting the Palar River in Vellore district and compliance with the Supreme Court's earlier environmental directions."
    },

    disclaimer:
      "This article is intended solely for informational purposes and summarises the Supreme Court's proceedings and directions. Readers should refer to the complete court orders for the full reasoning, operative directions and subsequent developments."
  },
  {
    slug: "story-23",

    title:
      "Allahabad High Court Criticises Practice Of Bypassing Statutory Appeals To Invoke Writ Jurisdiction",

    category: "Allahabad High Court",

    publishedAt: "2026-12-17T09:00:00+05:30",

    readTime: "6 min read",

    excerpt:
      "The Allahabad High Court has declined to entertain a writ petition challenging proceedings under the Uttar Pradesh Control of Goondas Act, 1970, observing that litigants should ordinarily exhaust an available statutory appeal before invoking Article 226 of the Constitution.",

    image: "/images/story23.png",

    sections: [
      {
        title: "High Court Questions Direct Invocation Of Article 226",

        content: [
          "The Allahabad High Court has expressed concern over the growing practice of litigants approaching the High Court directly under Article 226 of the Constitution, despite having an effective statutory remedy of appeal available under the relevant legislation.",

          "A Division Bench comprising Justice Shekhar B. Saraf and Justice Rajeev Bharti observed that directly invoking writ jurisdiction without first exhausting an available statutory remedy defeats the legislative intent behind the prescribed appellate mechanism and unnecessarily burdens the High Court.",

          "The Court was hearing a petition filed by Prince alias Prince Rawat, challenging an externment order dated November 13, 2026, along with a notice dated August 31, 2026, issued under Section 3 of the Uttar Pradesh Control of Goondas Act, 1970.",

          "The petitioner had approached the High Court under Article 226 instead of availing the appellate remedy provided under the Act.",

          "Expressing its concern over this practice, the Bench observed: “This Court fails to understand why, despite the availability of an efficacious statutory remedy, litigants are advised to directly invoke the extraordinary writ jurisdiction of this Court under Article 226 of the Constitution of India, without first availing themselves of the remedy specifically provided under the relevant statute.”",

          "The Court emphasised that constitutional judicial review cannot be treated as a substitute for an effective statutory appellate or remedial mechanism."
        ]
      },

      {
        title: "Petitioner Challenged Notice Based On Criminal Cases",

        content: [
          "The petitioner's case was that the notice initiating proceedings against him had been issued on the basis of three criminal cases registered against him, which, according to him, did not justify the action taken under the Goondas Act.",

          "His counsel relied upon the Allahabad High Court's earlier judgment in Goverdhan v. State of U.P., wherein a notice issued under the Act had been set aside on the ground that a person could not be categorised as a Goonda merely because of his implication in two criminal cases.",

          "The State, however, raised a preliminary objection regarding the maintainability of the writ petition.",

          "The Additional Government Advocate submitted that the petitioner had an efficacious alternative remedy of appeal under Section 6 of the Uttar Pradesh Control of Goondas Act, 1970, before the concerned Commissioner.",

          "The State argued that instead of pursuing this statutory remedy, the petitioner had directly approached the High Court under Article 226."
        ]
      },

      {
        title: "Section 6 Of Goondas Act Provides Statutory Appeal",

        content: [
          "Accepting the State's objection, the Bench noted that Section 6 of the Uttar Pradesh Control of Goondas Act provides an effective appellate remedy against an order passed under Section 3.",

          "The Court reiterated that although the jurisdiction of the High Court under Article 226 is wide, its exercise is subject to certain self-imposed limitations.",

          "One such limitation is the availability of an effective alternative statutory remedy.",

          "The Bench clarified that the rule requiring exhaustion of alternative remedies is not absolute. The High Court may still exercise its writ jurisdiction in exceptional circumstances, including cases involving lack of jurisdiction on the part of the authority, violation of fundamental rights, or breach of the principles of natural justice.",

          "However, the Bench found that the petitioner had failed to establish any exceptional circumstance warranting departure from the ordinary rule.",

          "The Court observed: “In the present case, learned counsel for the petitioner has failed to point out any exceptional circumstance warranting departure from the aforesaid rule.”"
        ]
      },

      {
        title: "Writ Jurisdiction Cannot Replace Statutory Appellate Mechanism",

        content: [
          "The High Court emphasised that litigants should ordinarily pursue the remedies specifically provided under the relevant enactment before invoking the extraordinary jurisdiction of the High Court.",

          "It noted that bypassing an available appellate mechanism not only undermines the statutory framework but also contributes to unnecessary litigation before the writ court.",

          "Accordingly, the Bench declined to entertain the petition and disposed of it with liberty to the petitioner to avail himself of the statutory appeal under Section 6 of the Uttar Pradesh Control of Goondas Act, 1970."
        ]
      }
    ],

    quote: {
      text:
        "In the present case, learned counsel for the petitioner has failed to point out any exceptional circumstance warranting departure from the aforesaid rule.",
      author: "Allahabad High Court"
    },

    highlightsTitle: "Key Highlights",

    highlights: [
      {
        title: "Alternative Remedy",
        description:
          "The Court emphasised that litigants should ordinarily exhaust an effective statutory appeal before invoking writ jurisdiction."
      },
      {
        title: "Section 6 Appeal",
        description:
          "The Uttar Pradesh Control of Goondas Act, 1970 provides an appellate remedy before the concerned Commissioner."
      },
      {
        title: "Exceptions Recognised",
        description:
          "Writ jurisdiction may still be exercised in exceptional cases involving lack of jurisdiction, violation of fundamental rights or breach of natural justice."
      },
      {
        title: "Petitioner's Challenge",
        description:
          "The petitioner challenged proceedings based on three criminal cases under the Uttar Pradesh Control of Goondas Act."
      },
      {
        title: "Outcome",
        description:
          "The High Court declined to entertain the writ petition but granted liberty to pursue the statutory appeal."
      }
    ],

    legalSignificance:
      "The judgment reiterates the principle that the availability of an effective alternative statutory remedy is ordinarily a ground for the High Court to decline the exercise of writ jurisdiction under Article 226. It also clarifies that this rule is not absolute and that constitutional courts retain the power to intervene in exceptional circumstances. The decision highlights the importance of respecting statutory appellate mechanisms while preserving the constitutional scope of judicial review.",

    caseDetails: {
      caseName:
        "Prince @ Prince Rawat v. State of U.P. Through Additional Chief Secretary, Home, U.P., Lucknow & Others",

      court: "Allahabad High Court",

      bench: "Justice Shekhar B. Saraf and Justice Rajeev Bharti",

      decisionDate: "17 December 2026",

      citation: "2026 LiveLaw (AB) 1033",

      disclaimer:
        "The writ petition was disposed of with liberty to the petitioner to pursue the statutory appeal under Section 6 of the Uttar Pradesh Control of Goondas Act, 1970."
    },

    disclaimer:
      "This article is intended solely for informational purposes and summarises the Allahabad High Court's observations and decision. Readers should refer to the complete judgment for the full legal reasoning and operative directions."
  },

  {
    slug: "story-24",

    title:
      "Justice B.V. Nagarathna: The Woman Set To Make Judicial History As India's First Female Chief Justice",

    category: "Supreme Court",

    publishedAt: "2026-12-26T09:00:00+05:30",

    readTime: "9 min read",

    excerpt:
      "Justice B.V. Nagarathna is expected to become India's first woman Chief Justice of India in September 2027. From her early legal career in Karnataka to landmark Supreme Court opinions on demonetisation, remission and constitutional accountability, her anticipated elevation marks a historic moment for India's higher judiciary.",

    image: "/images/story24.png",

    sections: [
      {
        title: "From The Karnataka Bar To The Supreme Court",

        content: [
          "For nearly eight decades, the office of the Chief Justice of India has remained occupied exclusively by men. Since the Supreme Court of India began functioning on January 26, 1950, 53 individuals have held the country's highest judicial office, but no woman has ever presided over the institution.",

          "That may change in 2027. Justice Bangalore Venkataramiah Nagarathna, a sitting judge of the Supreme Court of India, is expected to become the country's first woman Chief Justice of India under the established convention of appointing the senior-most judge to the position.",

          "Her expected tenure, however, will be brief. Scheduled to assume office on September 24, 2027, she is due to retire on October 29, 2027, giving her approximately 36 days at the helm of the Supreme Court.",

          "Yet, the significance of her anticipated appointment cannot be measured merely by the number of days she is expected to serve. It represents a milestone in the history of women's participation in India's higher judiciary.",

          "Born on October 30, 1962, in Bengaluru, Justice Nagarathna pursued her undergraduate education at Jesus and Mary College, University of Delhi, where she completed her Bachelor of Arts (Honours) in History in 1984.",

          "She subsequently obtained her law degree from the Campus Law Centre, University of Delhi, in July 1987.",

          "Justice Nagarathna began practising law in 1987, initially working with KESVY & Co., Advocates. She later established an independent legal practice in July 1994.",

          "During her years as an advocate, she dealt with a wide range of legal subjects, including constitutional law, administrative law, commercial law, family law and other civil matters. She also represented the Karnataka State Legal Services Authority and the Karnataka High Court Legal Services Committee.",

          "Her judicial career began with her appointment as an Additional Judge of the Karnataka High Court on February 18, 2008. She became a Permanent Judge on February 17, 2010.",

          "During her tenure at the Karnataka High Court, she also served as President of the Karnataka Judicial Academy and the Bangalore Mediation Centre.",

          "On August 31, 2021, she was elevated to the Supreme Court of India along with Justices Vikram Nath, J.K. Maheshwari and M.M. Sundresh.",

          "Her elevation placed her in the line of succession for the country's highest judicial office."
        ]
      },

      {
        title: "A Family Connection With The Office Of CJI",

        content: [
          "Justice Nagarathna's anticipated elevation carries an unusual historical connection.",

          "She is the daughter of Justice E.S. Venkataramiah, who served as the 19th Chief Justice of India in 1989.",

          "Justice E.S. Venkataramiah assumed office on June 19, 1989, and retired on December 17, 1989.",

          "If the established succession convention is followed in 2027, Justice Nagarathna would become the first woman to hold the office of CJI, making the father-daughter connection particularly notable in the history of the Supreme Court.",

          "However, her expected elevation is not simply a matter of family legacy. It follows her own judicial career, which includes several significant decisions involving constitutional interpretation, criminal law, governance and individual rights."
        ]
      },

      {
        title: "Judgments That Have Drawn National Attention",

        content: [
          "Justice Nagarathna has been part of several important Supreme Court decisions. Some of her opinions have attracted particular attention for their treatment of constitutional powers, executive action and individual liberties."
        ]
      },

      {
        title: "Demonetisation: The Lone Dissenting Opinion",

        content: [
          "One of her most widely discussed opinions came in Vivek Narayan Sharma v. Union of India (2023), concerning the Union Government's 2016 demonetisation exercise.",

          "A five-judge Constitution Bench upheld the demonetisation measure by a 4:1 majority.",

          "Justice Nagarathna delivered the sole dissenting opinion, holding that the demonetisation exercise was unlawful because the proposal had been initiated by the Central Government rather than through the statutory process contemplated under Section 26(2) of the Reserve Bank of India Act, 1934.",

          "She distinguished between the objective of the measure and the legality of the procedure adopted to implement it.",

          "Her opinion acknowledged that the stated objectives of demonetisation were well-intentioned but concluded that the process followed was legally defective.",

          "The dissent became an important part of the debate concerning the limits of executive power and the role of statutory procedure in major economic decisions."
        ]
      },

      {
        title: "Bilkis Bano Case: Remission Orders Set Aside",

        content: [
          "In Bilkis Yakub Rasool v. Union of India (2024), Justice Nagarathna authored the judgment setting aside the remission granted by the Gujarat Government to 11 convicts in the Bilkis Bano gang rape and murder case.",

          "The Supreme Court held that the Gujarat Government was not the appropriate government to decide the remission applications because the convicts had been tried and sentenced by a court in Maharashtra.",

          "The Court ruled that the competent government was Maharashtra, not Gujarat.",

          "The judgment examined the limits of State Government authority in granting remission and emphasised that statutory powers must be exercised by the authority legally empowered to do so.",

          "The decision also addressed the legality of the process through which the remission orders had been issued."
        ]
      },

      {
        title: "Freedom Of Speech And Ministerial Accountability",

        content: [
          "In Kaushal Kishore v. State of Uttar Pradesh (2023), a Constitution Bench considered whether additional restrictions could be imposed on the freedom of speech of public functionaries and whether the government could be held vicariously liable for statements made by its ministers.",

          "Justice Nagarathna authored a separate concurring opinion.",

          "While agreeing with the majority on the principal constitutional questions, she offered a distinct perspective on the responsibility of the government for statements made by its ministers.",

          "She observed that where a minister's statement reflects the official position of the government, the government may be held accountable. However, statements representing an individual's personal views cannot automatically be attributed to the government.",

          "The case arose from remarks made in connection with the Bulandshahr rape incident and involved questions concerning Article 19 and the constitutional principle of collective responsibility."
        ]
      },

      {
        title: "Bribery Cases And Circumstantial Evidence",

        content: [
          "In Neeraj Dutta v. State (Government of NCT of Delhi) (2023), Justice Nagarathna authored the judgment concerning the evidentiary requirements for establishing offences under the Prevention of Corruption Act, 1988.",

          "The Court held that a public servant could be convicted for demanding or accepting a bribe even where direct evidence was unavailable, provided the necessary facts were established through circumstantial evidence.",

          "The decision addressed the practical difficulties involved in proving corruption offences, which frequently occur without independent witnesses or direct documentary evidence."
        ]
      },

      {
        title: "Her Expected Appointment And The 36-Day Tenure",

        content: [
          "Justice Nagarathna is expected to become the 55th Chief Justice of India on September 24, 2027.",

          "The anticipated succession will follow the retirement of Justice Surya Kant, scheduled for February 9, 2027, and the subsequent tenure of Justice Vikram Nath, who is expected to retire on September 23, 2027.",

          "Justice Nagarathna will then have approximately 36 days before reaching the age of 65 and retiring on October 29, 2027.",

          "The short tenure is a consequence of the retirement-age framework applicable to Supreme Court judges and the seniority-based succession convention.",

          "The appointment, if formally made, would be historic even though it would not involve a prolonged tenure."
        ]
      },

      {
        title: "The Larger Question: Women's Representation In The Higher Judiciary",

        content: [
          "Justice Nagarathna's anticipated appointment also brings attention to a larger issue: the representation of women in India's judicial institutions.",

          "The first woman judge of the Supreme Court was Justice M. Fathima Beevi, appointed on October 6, 1989. Her appointment came nearly four decades after the Supreme Court was established.",

          "In 1991, Justice Leila Seth became the first woman Chief Justice of a State High Court when she took charge of the Himachal Pradesh High Court.",

          "These milestones were important, but women's representation at the highest levels of the judiciary has remained a subject of continuing discussion.",

          "The Supreme Court Observer's analysis, The First Woman Problem, has highlighted the limited number of women who have served on the Supreme Court and the broader challenges concerning gender representation in judicial leadership.",

          "The expected elevation of Justice Nagarathna therefore carries significance beyond the identity of the individual appointed. It raises questions about access to judicial leadership, opportunities for women in the legal profession and the institutional structures that shape judicial appointments."
        ]
      },

      {
        title: "Beyond Being The First",

        content: [
          "A first appointment is historically significant, but the larger measure of institutional progress lies in whether such milestones become more frequent and whether women have meaningful representation across all levels of the judiciary.",

          "Justice Nagarathna's anticipated elevation would end the long absence of women from the office of Chief Justice of India.",

          "Her judicial opinions on demonetisation, remission, ministerial accountability and corruption also demonstrate the range of constitutional and legal questions addressed during her time on the Supreme Court.",

          "When she takes office, if the expected succession materialises, she will not merely become the first woman to occupy the position. She will also become the head of an institution whose decisions shape constitutional governance, fundamental rights and the administration of justice across the country.",

          "The 36 days may be brief, but the historical significance of the moment will extend well beyond that period."
        ]
      }
    ],

    highlightsTitle: "Profile At A Glance",

    highlights: [
      {
        title: "Full Name",
        description:
          "Justice Bangalore Venkataramiah Nagarathna."
      },
      {
        title: "Date Of Birth",
        description:
          "October 30, 1962; born in Bengaluru, Karnataka."
      },
      {
        title: "Education",
        description:
          "B.A. (Honours) in History from Jesus and Mary College, University of Delhi, and LL.B. from Campus Law Centre, University of Delhi."
      },
      {
        title: "Legal Practice",
        description:
          "Began practising law in 1987."
      },
      {
        title: "Karnataka High Court",
        description:
          "Appointed Additional Judge on February 18, 2008, and became Permanent Judge on February 17, 2010."
      },
      {
        title: "Supreme Court",
        description:
          "Elevated to the Supreme Court on August 31, 2021."
      },
      {
        title: "Family Connection",
        description:
          "Daughter of former Chief Justice of India Justice E.S. Venkataramiah."
      },
      {
        title: "Expected Historic Milestone",
        description:
          "Expected to become India's first woman Chief Justice of India on September 24, 2027."
      },
      {
        title: "Expected Tenure",
        description:
          "Approximately 36 days, until her scheduled retirement on October 29, 2027."
      }
    ],

    legalSignificance:
      "Justice B.V. Nagarathna's anticipated elevation would mark a historic milestone in the representation of women in India's higher judiciary. Her judicial career has included significant opinions on executive power, statutory procedure, remission, freedom of speech and corruption. Her expected appointment also brings attention to the broader questions of gender representation and access to judicial leadership in constitutional institutions.",

    disclaimer:
      "This article is intended solely for informational purposes and provides an editorial profile based on publicly available judicial and biographical information. Justice B.V. Nagarathna's expected elevation to the office of Chief Justice of India remains subject to the formal constitutional appointment process. The anticipated succession dates and tenure may be subject to change."
  },






];


