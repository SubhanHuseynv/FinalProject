namespace JobSearch.Domain.Entities
{
    public class CandidateSavedJob
    {
        public long CandidateId { get; set; }
        public CandidateUser Candidate { get; set; }
        public long JobId { get; set; }
        public Job Job { get; set; }
    }
}
