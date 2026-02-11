using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Admin
{
    public class GetUserItemDto
    {
        public  string Id { get; set; }
         public string Name { get; set; }
        public string? Surname { get; set; }
        public string Profile { get; set; }
        public string Email { get; set; }
        public string Username { get; set; }
    }
    
    //burda usermanager de istifade etdiyimiz ucun iqueruable de record olmadigi ucun gereklidir
}
