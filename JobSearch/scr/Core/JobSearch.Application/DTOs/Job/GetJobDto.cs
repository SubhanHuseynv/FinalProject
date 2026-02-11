﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿using JobSearch.Application.DTOs.Skill;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Job
{
    public record GetJobDto(long Id,
        string Name,
        string Description,
        DateTime CreatedAt,
        DateTime EndedAt,
        string CreatedBy,
        string Range,
        int minSalary,
        int maxSalary,
        string Expertise,
        string JobType,
        int ExperienceDemand,
        string Category,
        string Country,
        string City,
        List<string> Benefits,
        List<string> RequiredSkills,
        List<string> Responsibilities,
        ICollection<GetSkillInJobDto> getSkills

        );
    
    
}