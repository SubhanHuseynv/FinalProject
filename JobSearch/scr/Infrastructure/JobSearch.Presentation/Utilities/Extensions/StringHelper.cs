using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Utilities.Extensions
{
    internal static class StringHelper
    {
        public static string Capitalize(this string str)
        {
            return string.Concat(str.Substring(0, 1).ToUpper(), str.Substring(1, str.Length-1).ToLower());
        }
    }
}
