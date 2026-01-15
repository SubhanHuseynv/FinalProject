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
        List<Job>? Jobs {  get; set; }
        List<Skill>? Skills { get; set; }

        //Categoryde joblarin islerin sayinin teyininde lazim ola biler.

    }
}
