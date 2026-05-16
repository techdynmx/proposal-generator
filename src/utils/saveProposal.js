import { supabase } from '../lib/supabase'

export async function saveProposal({ userId, formData, proposalContent }) {
  const { data, error } = await supabase.from('proposals').insert({
    user_id: userId,
    client_name: formData.clientBusiness,
    project_title: formData.projectTitle,
    proposal_content: proposalContent,
    form_data: formData,
  }).select('id').single()

  if (error) throw error
  return data.id
}
