using JobSearch.Domain.Entities.common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities
{
    public class Category:BaseNameable
    {
        //relations
        public ICollection<Job> Jobs {  get; set; }
        public ICollection<CategorySkill> CategorySkill { get; set; }

        //Categoryde joblarin islerin sayinin teyininde lazim ola biler.

    }
}
