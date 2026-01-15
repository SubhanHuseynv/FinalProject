using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities.common
{
    public abstract class BaseNameable:BaseAccountable
    {
        public string Name { get; set; }
        //?: burda name olan class lar abstract olmalidirmi?
        //Bes yaxsi ardicilliq nece olmalidir?
        //demeli ilk once her biri id dan almalidir bunun ise esas sebebi hamisinda id olur, daha sonra ise accountdan alinir, 
        //ve sonda nameable  den alinir,
        /*
         * bes niye gore bu classlar abstract olur?
         * Eslinde dogrudur men bunlardan niye gore abyekt yaradimki harada lazim olabiler?
         *bes namespace leri deyismek nece lazimdirmi?
         */
    }
}
